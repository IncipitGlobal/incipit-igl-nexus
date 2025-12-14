import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  to: string;
  subject: string;
  body: string;
  templateType?: string;
  userId?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, subject, body, templateType, userId }: EmailRequest = await req.json();
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

    // If no Resend API key, queue the email for later
    if (!RESEND_API_KEY) {
      console.log("No RESEND_API_KEY configured - queuing email for later");
      
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      const supabase = createClient(supabaseUrl, supabaseServiceKey);

      if (userId) {
        const { error } = await supabase.from("email_queue").insert({
          user_id: userId,
          recipient_email: to,
          subject,
          body,
          template_type: templateType,
          status: "pending"
        });

        if (error) {
          console.error("Failed to queue email:", error);
          throw new Error("Failed to queue email");
        }
      }

      return new Response(JSON.stringify({ 
        success: true, 
        queued: true,
        message: "Email queued for sending when email service is configured" 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send email via Resend
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "IGL Platform <noreply@igl.io>",
        to: [to],
        subject,
        html: body,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend API error:", response.status, errorText);
      throw new Error(`Email sending failed: ${response.status}`);
    }

    const result = await response.json();
    console.log("Email sent successfully:", result.id);

    return new Response(JSON.stringify({ 
      success: true, 
      emailId: result.id 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Send email error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
