import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.79.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface NotificationRequest {
  applicationType: 'licensor' | 'licensee' | 'factory' | 'service_provider';
  applicantName: string;
  applicantEmail: string;
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  applicationId: string;
  notes?: string;
}

const getStatusTemplate = (status: string, applicationType: string, applicantName: string) => {
  const templates: Record<string, { subject: string; body: string }> = {
    pending: {
      subject: `Application Received - ${applicationType.replace('_', ' ')}`,
      body: `
        <h1>Application Received</h1>
        <p>Dear ${applicantName},</p>
        <p>Thank you for submitting your ${applicationType.replace('_', ' ')} application to Incipit Global.</p>
        <p>Your application is now under review. We will notify you once we have an update.</p>
        <p>Best regards,<br>The Incipit Global Team</p>
      `
    },
    under_review: {
      subject: `Application Under Review - ${applicationType.replace('_', ' ')}`,
      body: `
        <h1>Application Under Review</h1>
        <p>Dear ${applicantName},</p>
        <p>Your ${applicationType.replace('_', ' ')} application is currently being reviewed by our team.</p>
        <p>We will notify you of the outcome shortly.</p>
        <p>Best regards,<br>The Incipit Global Team</p>
      `
    },
    approved: {
      subject: `Congratulations! Your Application Has Been Approved`,
      body: `
        <h1>Application Approved!</h1>
        <p>Dear ${applicantName},</p>
        <p>We are pleased to inform you that your ${applicationType.replace('_', ' ')} application has been approved!</p>
        <p>You can now access all ${applicationType.replace('_', ' ')} features on our platform.</p>
        <p>Welcome to the Incipit Global community!</p>
        <p>Best regards,<br>The Incipit Global Team</p>
      `
    },
    rejected: {
      subject: `Application Status Update`,
      body: `
        <h1>Application Update</h1>
        <p>Dear ${applicantName},</p>
        <p>Thank you for your interest in becoming a ${applicationType.replace('_', ' ')} on Incipit Global.</p>
        <p>After careful review, we regret to inform you that we are unable to approve your application at this time.</p>
        <p>You may reapply after addressing the feedback provided.</p>
        <p>Best regards,<br>The Incipit Global Team</p>
      `
    }
  };

  return templates[status] || templates.pending;
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { applicationType, applicantName, applicantEmail, status, applicationId, notes }: NotificationRequest = await req.json();

    if (!applicationType || !applicantName || !applicantEmail || !status) {
      throw new Error("Missing required fields");
    }

    const template = getStatusTemplate(status, applicationType, applicantName);

    // Queue the email
    const { error: emailError } = await supabase.from('email_queue').insert({
      user_id: applicationId,
      recipient_email: applicantEmail,
      subject: template.subject,
      body: template.body,
      template_type: 'application_status',
      metadata: { applicationType, status, notes },
      status: 'pending'
    });

    if (emailError) {
      console.error("Failed to queue email:", emailError);
    }

    // Create notification in database
    const { error: notificationError } = await supabase.from('notifications').insert({
      user_id: applicationId,
      title: template.subject,
      message: `Your ${applicationType.replace('_', ' ')} application status: ${status}`,
      type: 'application_status',
      metadata: { applicationType, status, notes }
    });

    if (notificationError) {
      console.error("Failed to create notification:", notificationError);
    }

    console.log(`Application notification sent for ${applicantEmail}, status: ${status}`);

    return new Response(
      JSON.stringify({ success: true, message: "Notification sent" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error sending application notification:", message);
    return new Response(
      JSON.stringify({ success: false, error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
};

serve(handler);
