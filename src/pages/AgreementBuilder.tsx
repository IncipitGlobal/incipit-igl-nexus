
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { ChevronRight, ChevronLeft, Settings, FileText, Bot } from "lucide-react";
import GeneralSection from "@/components/agreement-builder/GeneralSection";
import PartnershipSection from "@/components/agreement-builder/PartnershipSection";
import TokenAllocationSection from "@/components/agreement-builder/TokenAllocationSection";
import RightsGovernanceSection from "@/components/agreement-builder/RightsGovernanceSection";
import ReportingSection from "@/components/agreement-builder/ReportingSection";
import AgreementReview from "@/components/agreement-builder/AgreementReview";
import AgreementAIAssistant from "@/components/agreement-builder/AgreementAIAssistant";

const steps = [
  { id: "general", label: "General Information" },
  { id: "partnership", label: "Co-Branded Partnership" },
  { id: "allocation", label: "Token Allocation" },
  { id: "rights", label: "Rights & Governance" },
  { id: "reporting", label: "Reporting & Monitoring" },
  { id: "review", label: "Review & Generate" }
];

const AgreementBuilder = () => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState<string>("general");
  const [showAIAssistant, setShowAIAssistant] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    general: {
      ipName: "",
      country: "",
      photos: [],
      ipType: "",
      primaryOwner: "",
      tokenSymbol: "",
      totalTokenSupply: "",
      hasExpiry: false,
      tokenExpiry: null
    },
    partnership: {
      isCobranded: false,
      cobrands: [],
      contributionTypes: [],
      contributionDescription: ""
    },
    allocation: {
      brandAllocations: [],
      revenueShares: [],
      royaltySplit: [],
      monetizationMethod: "licensing",
      royaltyToTokenHolders: "5",
      royaltyPaymentSchedule: "monthly",
      revenueTrackingSource: "manual",
      payoutTrigger: "monthly",
      revenueStreamTypes: [],
      taxHandlingEntity: "",
      canTokensBeResold: false,
      transferConditions: "",
      partners: []
    },
    rights: {
      tokenRightsManager: "",
      licensingRightsControl: "joint",
      brandingUseRules: "",
      votingRights: [],
      canBeSublicensed: false,
      sublicensingRules: ""
    },
    reporting: {
      trackFanMetrics: false,
      salesIntegration: false,
      contractDocument: null,
      termsAccepted: false
    }
  });

  const updateFormData = (section: string, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        ...data
      }
    }));
  };

  const goToNextStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    }
  };

  const goToPreviousStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id);
    }
  };

  const handleGenerateAgreement = () => {
    toast({
      title: "Agreement Generated",
      description: "Your tokenized IP agreement has been created successfully.",
      duration: 5000,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold tracking-tight">Agreement Builder</h1>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowAIAssistant(!showAIAssistant)}
          className="flex items-center gap-2"
        >
          <Bot size={16} />
          {showAIAssistant ? "Hide AI Assistant" : "Show AI Assistant"}
        </Button>
      </div>
      
      {/* Steps indicator */}
      <div className="hidden sm:flex items-center justify-center gap-2 mb-6">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <Button 
              variant={currentStep === step.id ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentStep(step.id)}
              className={`rounded-full px-4 ${currentStep === step.id ? 'bg-purple-600' : ''}`}
            >
              {index + 1}
            </Button>
            {index < steps.length - 1 && (
              <div className="h-[2px] w-10 bg-gray-200"></div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <Card>
            <CardContent className="pt-6">
              {currentStep === "general" && (
                <GeneralSection 
                  data={formData.general} 
                  updateData={(data) => updateFormData("general", data)} 
                />
              )}
              {currentStep === "partnership" && (
                <PartnershipSection 
                  data={formData.partnership} 
                  updateData={(data) => updateFormData("partnership", data)} 
                />
              )}
              {currentStep === "allocation" && (
                <TokenAllocationSection 
                  data={formData.allocation} 
                  updateData={(data) => updateFormData("allocation", data)}
                  partners={formData.partnership.isCobranded ? formData.partnership.cobrands : []} 
                  primaryOwner={formData.general.primaryOwner}
                />
              )}
              {currentStep === "rights" && (
                <RightsGovernanceSection 
                  data={formData.rights} 
                  updateData={(data) => updateFormData("rights", data)} 
                />
              )}
              {currentStep === "reporting" && (
                <ReportingSection 
                  data={formData.reporting} 
                  updateData={(data) => updateFormData("reporting", data)} 
                />
              )}
              {currentStep === "review" && (
                <AgreementReview 
                  formData={formData} 
                  onGenerate={handleGenerateAgreement} 
                />
              )}
            </CardContent>
          </Card>
          
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={goToPreviousStep}
              disabled={currentStep === steps[0].id}
              className="flex items-center gap-2"
            >
              <ChevronLeft size={16} />
              Previous
            </Button>
            {currentStep !== steps[steps.length - 1].id ? (
              <Button onClick={goToNextStep} className="flex items-center gap-2">
                Next
                <ChevronRight size={16} />
              </Button>
            ) : (
              <Button onClick={handleGenerateAgreement} className="bg-purple-600 hover:bg-purple-700">
                <FileText className="mr-2 h-4 w-4" /> Generate Agreement
              </Button>
            )}
          </div>
        </div>
        
        {showAIAssistant && (
          <div className="w-full lg:w-1/3 xl:w-1/4">
            <AgreementAIAssistant formData={formData} currentStep={currentStep} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AgreementBuilder;
