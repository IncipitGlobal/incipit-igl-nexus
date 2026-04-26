import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface GenerateRequest {
  prompt: string;
  category?: string;
  title?: string;
  generateImage?: boolean;
  articleId?: string; // optional: when generating an image for an existing article, persist meta
}

/**
 * Best-effort decoder of image dimensions from raw bytes.
 * Supports PNG, JPEG, GIF, WebP (VP8/VP8L/VP8X). Returns null on unknown formats.
 */
function getImageDimensions(
  bytes: Uint8Array,
  mime: string
): { width: number; height: number } | null {
  try {
    // PNG: 8-byte signature + IHDR chunk -> width(4) height(4) at offset 16/20
    if (mime === "image/png" && bytes.length >= 24) {
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      return { width: dv.getUint32(16), height: dv.getUint32(20) };
    }
    // GIF: width @ 6 (LE u16), height @ 8 (LE u16)
    if (mime === "image/gif" && bytes.length >= 10) {
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      return { width: dv.getUint16(6, true), height: dv.getUint16(8, true) };
    }
    // JPEG: scan SOF markers
    if (mime === "image/jpeg" && bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
      let i = 2;
      while (i < bytes.length - 9) {
        if (bytes[i] !== 0xff) { i++; continue; }
        const marker = bytes[i + 1];
        i += 2;
        // Standalone markers
        if (marker === 0xd8 || marker === 0xd9) continue;
        const segLen = (bytes[i] << 8) | bytes[i + 1];
        // SOF0..SOF3, SOF5..SOF7, SOF9..SOF11, SOF13..SOF15
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          const height = (bytes[i + 3] << 8) | bytes[i + 4];
          const width = (bytes[i + 5] << 8) | bytes[i + 6];
          return { width, height };
        }
        i += segLen;
      }
    }
    // WebP: RIFF .... WEBP
    if (
      mime === "image/webp" &&
      bytes.length >= 30 &&
      bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
    ) {
      const fourcc = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (fourcc === "VP8 ") {
        // width @ 26 (LE u16) & 0x3fff
        const w = dv.getUint16(26, true) & 0x3fff;
        const h = dv.getUint16(28, true) & 0x3fff;
        return { width: w, height: h };
      } else if (fourcc === "VP8L") {
        // 1-byte signature 0x2f then 14-bit w-1, 14-bit h-1
        const b0 = bytes[21], b1 = bytes[22], b2 = bytes[23], b3 = bytes[24];
        const w = 1 + (((b1 & 0x3f) << 8) | b0);
        const h = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
        return { width: w, height: h };
      } else if (fourcc === "VP8X") {
        // canvas width-1 @ 24 (24-bit LE), height-1 @ 27 (24-bit LE)
        const w = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
        const h = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
        return { width: w, height: h };
      }
    }
  } catch (e) {
    console.error("dimension decode failed:", e);
  }
  return null;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    // Extract user from token
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    
    const { data: { user }, error: userError } = await userClient.auth.getUser();
    if (userError || !user) throw new Error("Unauthorized");

    const { prompt, category, title, generateImage, articleId } = (await req.json()) as GenerateRequest;

    if (!prompt) {
      throw new Error("Prompt is required");
    }

    const adminClient = createClient(supabaseUrl, supabaseServiceKey);

    // Handle image generation request — generate, then upload to Storage as HTTPS URL
    if (generateImage) {
      const imageResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Deno.env.get("LOVABLE_API_KEY")}`,
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-image",
          messages: [
            {
              role: "user",
              content: `Generate a professional, high-quality hero image for a magazine article titled: "${title || prompt}". Category: ${category || "Business & Licensing"}. Style: modern, editorial, professional photography feel. No text in the image.`,
            },
          ],
          modalities: ["image", "text"],
        }),
      });

      if (imageResponse.ok) {
        const imageData = await imageResponse.json();
        const dataUrl: string | undefined =
          imageData.choices?.[0]?.message?.images?.[0]?.image_url?.url;

        if (dataUrl && dataUrl.startsWith("data:")) {
          const match = dataUrl.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
          if (match) {
            const mimeType = match[1];
            const base64 = match[2];
            const ext = mimeType.split("/")[1].replace("+xml", "") || "png";
            const binary = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
            const filename = `${user.id}/${crypto.randomUUID()}.${ext}`;

            const { error: uploadError } = await adminClient.storage
              .from("content-images")
              .upload(filename, binary, {
                contentType: mimeType,
                cacheControl: "31536000",
                upsert: false,
              });

            if (!uploadError) {
              const { data: pub } = adminClient.storage
                .from("content-images")
                .getPublicUrl(filename);

              const dims = getImageDimensions(binary, mimeType);
              const width = dims?.width ?? null;
              const height = dims?.height ?? null;

              // Persist meta on the article if we have one
              if (articleId) {
                await adminClient
                  .from("content_articles")
                  .update({
                    featured_image_url: pub.publicUrl,
                    image_width: width,
                    image_height: height,
                    image_mime_type: mimeType,
                  })
                  .eq("id", articleId);
              }

              return new Response(
                JSON.stringify({
                  success: true,
                  imageUrl: pub.publicUrl,
                  width,
                  height,
                  mimeType,
                  byteSize: binary.byteLength,
                }),
                { headers: { ...corsHeaders, "Content-Type": "application/json" } }
              );
            }
            console.error("Storage upload failed:", uploadError);
          }
        } else if (dataUrl) {
          return new Response(
            JSON.stringify({ success: true, imageUrl: dataUrl }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
      }

      return new Response(
        JSON.stringify({ success: true, imageUrl: null }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Use Lovable AI Gateway for content generation
    const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!lovableApiKey) {
      throw new Error("AI service not configured");
    }

    const systemPrompt = `You are an expert content writer specializing in brand licensing, IP monetization, and business partnerships. Write professional, engaging articles that provide valuable insights for industry professionals including brand owners, licensees, manufacturers, and licensing agencies.

Your writing should:
- Be informative and data-driven
- Include industry-specific terminology appropriately
- Provide actionable insights
- Maintain a professional yet engaging tone
- Be structured with clear sections and bullet points where appropriate`;

    const userPrompt = `${category ? `Category: ${category}\n` : ''}${title ? `Title suggestion: ${title}\n` : ''}

User request: ${prompt}

Please write a comprehensive article (approximately 500-800 words) about this topic. Include:
1. An engaging introduction
2. Key insights and trends
3. Practical implications for the licensing industry
4. A forward-looking conclusion

Format the article with clear paragraph breaks.`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableApiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error("AI API error:", errorText);
      throw new Error("AI generation failed");
    }

    const aiData = await aiResponse.json();
    const generatedContent = aiData.choices?.[0]?.message?.content || "";

    // Generate a title if not provided
    let generatedTitle = title;
    if (!generatedTitle) {
      const titleResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${lovableApiKey}`,
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-lite",
          messages: [
            { role: "system", content: "Generate a single compelling article title. Return ONLY the title, no quotes or explanation." },
            { role: "user", content: `Generate a title for this article:\n\n${generatedContent.substring(0, 500)}` },
          ],
          max_tokens: 100,
          temperature: 0.8,
        }),
      });

      if (titleResponse.ok) {
        const titleData = await titleResponse.json();
        generatedTitle = titleData.choices?.[0]?.message?.content?.trim() || "Untitled Article";
      }
    }

    // Generate a summary
    const summaryResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${lovableApiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash-lite",
        messages: [
          { role: "system", content: "Generate a brief 1-2 sentence summary of the article. Return ONLY the summary." },
          { role: "user", content: generatedContent.substring(0, 1000) },
        ],
        max_tokens: 100,
        temperature: 0.5,
      }),
    });

    let summary = "";
    if (summaryResponse.ok) {
      const summaryData = await summaryResponse.json();
      summary = summaryData.choices?.[0]?.message?.content?.trim() || "";
    }

    // Save the article to the database (adminClient already created above)


    const { data: article, error: insertError } = await adminClient
      .from("content_articles")
      .insert({
        title: generatedTitle || "AI Generated Article",
        content: generatedContent,
        summary,
        categories: category ? [category] : [],
        tags: ["ai-generated"],
        status: "draft",
        is_ai_generated: true,
        ai_prompt: prompt,
        author_id: user.id,
        author_name: user.user_metadata?.first_name || "AI Assistant",
      })
      .select()
      .single();

    if (insertError) throw insertError;

    return new Response(
      JSON.stringify({
        success: true,
        article: {
          id: article.id,
          title: generatedTitle,
          content: generatedContent,
          summary,
        },
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("AI generation error:", error);
    return new Response(
      JSON.stringify({ success: false, error: String(error) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
