
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Lightbulb, AlertCircle } from "lucide-react";

interface AgreementAIAssistantProps {
  formData: any;
  currentStep: string;
}

// Sample recommendations based on form state
const generateRecommendations = (formData: any, currentStep: string): string[] => {
  const recommendations: string[] = [];
  
  switch (currentStep) {
    case "general":
      if (!formData.general.ipName) {
        recommendations.push("✏️ Add a descriptive name for your IP asset.");
      }
      if (!formData.general.tokenSymbol && formData.general.ipName) {
        recommendations.push("💡 A token symbol helps with identification in marketplaces.");
      }
      if (!formData.general.ipType) {
        recommendations.push("🏷️ Select an IP type to clarify the nature of your asset.");
      }
      break;
      
    case "partnership":
      if (formData.partnership.isCobranded) {
        if (formData.partnership.cobrands.length === 0) {
          recommendations.push("👥 Add at least one co-brand partner to proceed.");
        }
        if (formData.partnership.contributionTypes.length === 0) {
          recommendations.push("🔍 Select contribution types to clarify partner roles.");
        }
        if (!formData.partnership.contributionDescription) {
          recommendations.push("📝 Add a detailed description of partner contributions.");
        }
      }
      break;
      
    case "allocation":
      const totalAllocation = formData.allocation.brandAllocations.reduce(
        (sum: number, item: any) => sum + parseFloat(item.percentage || 0), 0
      );
      
      if (totalAllocation !== 100) {
        recommendations.push(`⚠️ Token allocation currently totals ${totalAllocation}%. Adjust to reach exactly 100%.`);
      }
      
      const totalRevenue = formData.allocation.revenueShares.reduce(
        (sum: number, item: any) => sum + parseFloat(item.percentage || 0), 0
      );
      
      if (totalRevenue !== 100) {
        recommendations.push(`⚠️ Revenue share currently totals ${totalRevenue}%. Adjust to reach exactly 100%.`);
      }
      
      if (formData.allocation.canTokensBeResold && !formData.allocation.transferConditions) {
        recommendations.push("🛡️ Consider adding transfer conditions to protect your IP rights.");
      }
      break;
      
    case "rights":
      if (!formData.rights.tokenRightsManager) {
        recommendations.push("👤 Assign a token rights manager to clarify governance.");
      }
      if (!formData.rights.brandingUseRules) {
        recommendations.push("🎨 Define branding use rules to protect visual identity.");
      }
      if (formData.rights.votingRights.length === 0) {
        recommendations.push("🗳️ Consider adding voting rights to formalize decision making.");
      }
      break;
      
    case "reporting":
      if (!formData.reporting.termsAccepted) {
        recommendations.push("📜 Don't forget to accept the terms and conditions.");
      }
      if (!formData.reporting.trackFanMetrics) {
        recommendations.push("📊 Enabling fan metrics tracking can provide valuable insights.");
      }
      if (!formData.reporting.contractDocument) {
        recommendations.push("📄 Upload a contract document for legal protection.");
      }
      break;
      
    case "review":
      // Check for completeness
      const incomplete = [];
      
      if (!formData.general.ipName || !formData.general.country || !formData.general.ipType) {
        incomplete.push("General information");
      }
      
      if (formData.partnership.isCobranded && 
          (formData.partnership.cobrands.length === 0 || formData.partnership.contributionTypes.length === 0)) {
        incomplete.push("Partnership details");
      }
      
      if (!formData.rights.licensingRightsControl) {
        incomplete.push("Rights and governance");
      }
      
      if (!formData.reporting.termsAccepted) {
        incomplete.push("Terms acceptance");
      }
      
      if (incomplete.length > 0) {
        recommendations.push(`⚠️ Some sections are incomplete: ${incomplete.join(", ")}.`);
      } else {
        recommendations.push("✅ All required information has been completed. Review carefully before generating.");
      }
      break;
  }
  
  // Add generic recommendations if no specific ones
  if (recommendations.length === 0) {
    recommendations.push("👍 Your current section looks complete!");
  }
  
  return recommendations;
};

const mockResponses: Record<string, string[]> = {
  "token allocation": [
    "Token allocation should be based on each partner's contribution value. Consider factors like brand equity, market reach, and resource investment.",
    "It's common to reserve 10-15% of tokens for future marketing and community incentives."
  ],
  "revenue share": [
    "Revenue shares can differ from token allocation if certain partners are more involved in ongoing operations versus initial contribution.",
    "Consider milestone-based adjustments to revenue share as the IP develops and grows in value."
  ],
  "licensing": [
    "For co-branded IPs, joint approval is often the safest approach to maintain quality control across all brand identities.",
    "Consider setting up a streamlined approval process with defined SLAs to prevent licensing bottlenecks."
  ],
  "legal": [
    "This agreement should be reviewed by legal counsel representing all parties before final execution.",
    "Consider defining a dispute resolution mechanism specific to IP matters, such as arbitration through WIPO."
  ],
  "tokenization": [
    "Tokenized IP can be represented on various blockchains. Consider factors like gas fees, transaction speed, and ecosystem adoption.",
    "Smart contracts can automate royalty distributions when properly configured with oracle integrations."
  ]
};

const AgreementAIAssistant: React.FC<AgreementAIAssistantProps> = ({ formData, currentStep }) => {
  const [userQuery, setUserQuery] = useState<string>("");
  const [conversation, setConversation] = useState<{role: "user" | "assistant", content: string}[]>([
    {
      role: "assistant",
      content: "Hello! I'm your AI assistant for creating tokenized IP agreements. Ask me any questions about IP tokenization, revenue shares, or legal considerations."
    }
  ]);
  
  const recommendations = generateRecommendations(formData, currentStep);
  
  const handleSendMessage = () => {
    if (!userQuery.trim()) return;
    
    // Add user message to conversation
    setConversation(prev => [...prev, { role: "user", content: userQuery }]);
    
    // Generate a response based on user query
    setTimeout(() => {
      let response = "I'm not sure about that. Can you provide more details about what you're looking for?";
      
      // Look for keywords in the query
      const lowercaseQuery = userQuery.toLowerCase();
      
      Object.entries(mockResponses).forEach(([keyword, responses]) => {
        if (lowercaseQuery.includes(keyword)) {
          response = responses[Math.floor(Math.random() * responses.length)];
        }
      });
      
      // Add assistant response to conversation
      setConversation(prev => [...prev, { role: "assistant", content: response }]);
    }, 500);
    
    // Clear input field
    setUserQuery("");
  };
  
  return (
    <Card className="h-full">
      <CardHeader className="bg-muted/30 border-b pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Bot className="h-5 w-5 text-purple-600" />
          Agreement AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex flex-col h-full max-h-[600px]">
          <div className="flex-1 overflow-auto p-4">
            {/* Recommendations */}
            <div className="mb-4 p-3 bg-purple-50 rounded-lg border border-purple-100">
              <div className="flex items-center text-sm font-medium text-purple-800 mb-2">
                <Lightbulb className="h-4 w-4 mr-1" />
                Smart Recommendations
              </div>
              <ul className="text-sm space-y-1 text-purple-700">
                {recommendations.map((rec, i) => (
                  <li key={i} className="pl-5 relative">
                    <span className="block">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Conversation */}
            <div className="space-y-4">
              {conversation.map((message, index) => (
                <div 
                  key={index} 
                  className={`flex ${message.role === "assistant" ? "justify-start" : "justify-end"}`}
                >
                  <div 
                    className={`rounded-lg px-3 py-2 max-w-[80%] text-sm
                      ${message.role === "assistant" 
                        ? "bg-muted" 
                        : "bg-purple-600 text-white"}`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Legal disclaimer */}
            <div className="mt-6 p-3 bg-amber-50 rounded-lg border border-amber-100">
              <div className="flex items-center text-sm font-medium text-amber-800 mb-1">
                <AlertCircle className="h-4 w-4 mr-1" />
                Important Notice
              </div>
              <p className="text-xs text-amber-700">
                This AI assistant provides general guidance only. All agreements should be reviewed by qualified legal counsel before execution.
              </p>
            </div>
          </div>
          
          <div className="p-4 border-t mt-auto">
            <div className="flex gap-2">
              <Input
                placeholder="Ask a question about your agreement..."
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSendMessage();
                  }
                }}
              />
              <Button 
                type="button"
                size="icon"
                onClick={handleSendMessage}
                disabled={!userQuery.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgreementAIAssistant;
