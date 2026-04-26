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

    const { prompt, category, title, generateImage } = (await req.json()) as GenerateRequest;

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
          // Parse "data:image/png;base64,XXXX"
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

              return new Response(
                JSON.stringify({ success: true, imageUrl: pub.publicUrl }),
                { headers: { ...corsHeaders, "Content-Type": "application/json" } }
              );
            }
            console.error("Storage upload failed:", uploadError);
          }
        } else if (dataUrl) {
          // Already an https URL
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

    // Save the article to the database
    const adminClient = createClient(supabaseUrl, supabaseServiceKey);
    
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
