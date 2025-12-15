import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface AIRequest {
  type: "ip_analysis" | "agreement_analysis" | "royalty_optimization" | "cobranding_message" | "token_optimization" | "project_suggestions" | "ip-registration-help" | "admin_analytics" | "general";
  data?: Record<string, unknown>;
  context?: Record<string, unknown>;
  userId?: string;
}

const systemPrompts: Record<string, string> = {
  ip_analysis: `You are an IP (Intellectual Property) portfolio analyst. Analyze the provided IP assets and provide insights on:
- Market value estimation and trends
- Growth potential and opportunities
- Risk assessment
- Licensing recommendations
- Competitive positioning
Provide structured JSON responses with clear metrics and actionable recommendations.`,

  agreement_analysis: `You are a licensing agreement analyst. Analyze the provided agreements and provide insights on:
- Agreement health and compliance status
- Revenue performance vs projections
- Risk factors and mitigation strategies
- Optimization opportunities
- Renewal recommendations
Provide structured JSON responses with clear metrics and actionable recommendations.`,

  royalty_optimization: `You are a royalty payment optimization specialist. Analyze payment patterns and provide:
- Payment schedule optimization recommendations
- Cash flow improvement strategies
- Overdue payment risk assessment
- Automation opportunities
- Cost reduction suggestions
Provide structured JSON responses with clear metrics and actionable recommendations.`,

  cobranding_message: `You are a co-branding and partnership communication specialist. Generate professional partnership messages that:
- Highlight mutual benefits and synergies
- Present compelling value propositions
- Maintain professional tone
- Include clear call-to-action
- Personalize based on recipient profile
Generate compelling, ready-to-send partnership proposals.`,

  token_optimization: `You are an IGL/NRM token optimization specialist. Analyze token holdings and provide:
- Staking strategy recommendations
- Yield farming opportunities
- Risk-adjusted return analysis
- Portfolio rebalancing suggestions
- Market timing insights
Provide structured JSON responses with clear metrics and actionable recommendations.`,

  project_suggestions: `You are a project management AI assistant. Based on the project context, provide:
- Task prioritization recommendations
- Resource allocation suggestions
- Timeline optimization strategies
- Risk identification and mitigation
- Milestone tracking insights
Provide structured JSON responses with clear actionable tasks.`,

  "ip-registration-help": `You are an expert IP registration assistant helping users register intellectual property. 
        
You specialize in THREE types of IP:
1. **Creative Assets** - Digital content, art, designs, music, photography, video, gaming assets
2. **Copyrights** - Literary works, musical compositions, artistic works, software, films
3. **Trademarks** - Brand names, logos, service marks, trade dress, sound marks

Guidelines:
- Be helpful, clear, and concise
- Explain the differences between IP types when asked
- Help users determine which type of IP protection they need
- Provide step-by-step guidance on the registration process
- Answer questions about requirements, documents, and timelines
- Be encouraging and supportive
- Use bullet points for clarity
- Keep responses under 200 words unless more detail is requested`,

  admin_analytics: `You are a platform analytics AI specialist for an IP licensing platform. You analyze platform data and provide strategic insights.

Based on the analysis type, provide detailed insights on:

**Platform Performance**: Analyze overall health metrics, identify bottlenecks, and suggest improvements.

**User Trends**: Analyze user growth patterns, engagement metrics, cohort analysis, and behavioral insights.

**Monetization Forecast**: Predict revenue opportunities, analyze monetization efficiency, and suggest optimization strategies.

**IP Market Insights**: Analyze IP registration trends, popular categories, market demand, and licensing opportunities.

**Growth Forecast**: Predict platform growth, identify expansion opportunities, and suggest scaling strategies.

Format your response with:
- Key insights (bullet points)
- Specific recommendations (numbered list)
- Metrics to track
- Potential risks and mitigation strategies

Be data-driven, specific, and actionable. Use the provided platform data to ground your analysis.`,

  general: `You are an AI assistant for an IP licensing and management platform. Help users with:
- Understanding platform features
- Answering questions about IP licensing
- Providing general guidance on intellectual property management
- Explaining royalty structures and agreements
Be helpful, concise, and professional.`
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, data, context, userId }: AIRequest = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = systemPrompts[type] || systemPrompts.general;
    
    let messages = [{ role: "system", content: systemPrompt }];
    
    // Handle ip-registration-help with conversation history
    if (type === "ip-registration-help" && context) {
      const conversationHistory = (context.messages as Array<{role: string, content: string}> || []).slice(-6);
      messages = [
        { role: "system", content: systemPrompt },
        ...conversationHistory.map((m: {role: string, content: string}) => ({ role: m.role, content: m.content })),
        { role: "user", content: (context.question as string) || "Help me register my IP" }
      ];
    } else if (type === "admin_analytics" && data) {
      const analysisType = data.analysisType as string;
      const platformData = data.platformData as Record<string, unknown>;
      const customQuery = data.customQuery as string;
      
      const userMessage = customQuery 
        ? `Custom Query: ${customQuery}\n\nPlatform Data: ${JSON.stringify(platformData, null, 2)}`
        : `Analysis Type: ${analysisType}\n\nPlatform Data: ${JSON.stringify(platformData, null, 2)}\n\nProvide a detailed ${analysisType.replace('_', ' ')} analysis.`;
      
      messages.push({ role: "user", content: userMessage });
    } else {
      messages.push({ role: "user", content: JSON.stringify(data || context || {}) });
    }

    console.log(`AI Assistant request - Type: ${type}, UserId: ${userId}`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;

    console.log(`AI Assistant response received for type: ${type}`);

    return new Response(JSON.stringify({ 
      success: true, 
      result: content,
      type,
      timestamp: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("AI Assistant error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
