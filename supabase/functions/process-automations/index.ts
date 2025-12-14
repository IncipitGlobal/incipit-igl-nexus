import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log("Processing automations...");

    // Get all active automation rules
    const { data: rules, error: rulesError } = await supabase
      .from("automation_rules")
      .select("*")
      .eq("is_active", true);

    if (rulesError) {
      throw new Error(`Failed to fetch automation rules: ${rulesError.message}`);
    }

    const results = [];

    for (const rule of rules || []) {
      try {
        let shouldTrigger = false;
        const triggerConfig = rule.trigger_config as Record<string, unknown>;
        const actionConfig = rule.action_config as Record<string, unknown>;

        // Check trigger conditions
        switch (rule.trigger_type) {
          case "royalty_due": {
            // Check for royalty payments due within the configured days
            const daysBeforeDue = (triggerConfig.days_before || 7) as number;
            const { data: duePayments } = await supabase
              .from("royalty_payments")
              .select("*")
              .eq("user_id", rule.user_id)
              .eq("status", "pending")
              .lte("due_date", new Date(Date.now() + daysBeforeDue * 24 * 60 * 60 * 1000).toISOString());

            shouldTrigger = (duePayments?.length || 0) > 0;
            break;
          }

          case "agreement_expiring": {
            const daysBeforeExpiry = (triggerConfig.days_before || 30) as number;
            const { data: expiringAgreements } = await supabase
              .from("agreements")
              .select("*")
              .eq("user_id", rule.user_id)
              .eq("status", "active")
              .lte("end_date", new Date(Date.now() + daysBeforeExpiry * 24 * 60 * 60 * 1000).toISOString());

            shouldTrigger = (expiringAgreements?.length || 0) > 0;
            break;
          }

          case "scheduled": {
            // For scheduled triggers, check if it's time to run
            const lastTriggered = rule.last_triggered_at ? new Date(rule.last_triggered_at) : null;
            const intervalHours = (triggerConfig.interval_hours || 24) as number;
            
            if (!lastTriggered) {
              shouldTrigger = true;
            } else {
              const hoursSinceLastTrigger = (Date.now() - lastTriggered.getTime()) / (1000 * 60 * 60);
              shouldTrigger = hoursSinceLastTrigger >= intervalHours;
            }
            break;
          }
        }

        if (shouldTrigger) {
          // Execute the action
          switch (rule.action_type) {
            case "create_notification": {
              await supabase.from("notifications").insert({
                user_id: rule.user_id,
                title: (actionConfig.title as string) || "Automation Alert",
                message: (actionConfig.message as string) || "An automated alert was triggered",
                type: (actionConfig.notification_type as string) || "info",
                metadata: { automation_rule_id: rule.id }
              });
              break;
            }

            case "queue_email": {
              await supabase.from("email_queue").insert({
                user_id: rule.user_id,
                recipient_email: actionConfig.recipient_email as string,
                subject: (actionConfig.subject as string) || "Automated Notification",
                body: (actionConfig.body as string) || "This is an automated email.",
                template_type: "automation",
                status: "pending"
              });
              break;
            }
          }

          // Update last triggered time
          await supabase
            .from("automation_rules")
            .update({ last_triggered_at: new Date().toISOString() })
            .eq("id", rule.id);

          results.push({ ruleId: rule.id, name: rule.name, triggered: true });
          console.log(`Automation triggered: ${rule.name}`);
        } else {
          results.push({ ruleId: rule.id, name: rule.name, triggered: false });
        }

      } catch (ruleError) {
        console.error(`Error processing rule ${rule.id}:`, ruleError);
        results.push({ ruleId: rule.id, name: rule.name, error: (ruleError as Error).message });
      }
    }

    console.log(`Processed ${results.length} automation rules`);

    return new Response(JSON.stringify({ 
      success: true, 
      processed: results.length,
      results 
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Process automations error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
