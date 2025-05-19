
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface ComplianceSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const ComplianceSection: React.FC<ComplianceSectionProps> = ({ data, updateData }) => {
  const jurisdictions = [
    "United States (Delaware)",
    "United States (New York)",
    "United Kingdom",
    "European Union",
    "Singapore",
    "Japan",
    "Australia",
    "Canada",
    "Other (specify)"
  ];
  
  const complianceOptions = [
    { id: "gdpr", label: "GDPR (EU)" },
    { id: "ccpa", label: "CCPA (California)" },
    { id: "hipaa", label: "HIPAA (US Healthcare)" },
    { id: "local_ip", label: "IP Law (Local Jurisdiction)" },
    { id: "sec", label: "Securities Regulations" }
  ];
  
  const fraudDetectionOptions = [
    { id: "revenue_anomaly", label: "Revenue anomaly alerts" },
    { id: "high_frequency", label: "Flag high-frequency transfers" },
    { id: "unusual_activity", label: "Unusual activity monitoring" },
    { id: "wallet_verification", label: "Wallet verification checks" }
  ];
  
  const toggleComplianceOption = (optionId: string) => {
    const currentOptions = data.complianceOptions || [];
    
    if (currentOptions.includes(optionId)) {
      updateData({
        complianceOptions: currentOptions.filter((id: string) => id !== optionId)
      });
    } else {
      updateData({
        complianceOptions: [...currentOptions, optionId]
      });
    }
  };
  
  const toggleFraudDetectionOption = (optionId: string) => {
    const currentOptions = data.fraudDetectionOptions || [];
    
    if (currentOptions.includes(optionId)) {
      updateData({
        fraudDetectionOptions: currentOptions.filter((id: string) => id !== optionId)
      });
    } else {
      updateData({
        fraudDetectionOptions: [...currentOptions, optionId]
      });
    }
  };
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Compliance & Legal Settings</h3>
      <p className="text-sm text-gray-500">
        Define the legal framework and compliance requirements for this licensing agreement.
      </p>
      
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="jurisdiction">Legal Jurisdiction</Label>
            <Select
              value={data.jurisdiction || ""}
              onValueChange={(value) => updateData({ jurisdiction: value })}
            >
              <SelectTrigger id="jurisdiction">
                <SelectValue placeholder="Select jurisdiction" />
              </SelectTrigger>
              <SelectContent>
                {jurisdictions.map((jurisdiction) => (
                  <SelectItem key={jurisdiction} value={jurisdiction}>
                    {jurisdiction}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">The governing law for this agreement</p>
          </div>
          
          {data.jurisdiction === "Other (specify)" && (
            <div className="space-y-2">
              <Label htmlFor="customJurisdiction">Specify Jurisdiction</Label>
              <Input
                id="customJurisdiction"
                placeholder="E.g., Hong Kong"
                value={data.customJurisdiction || ""}
                onChange={(e) => updateData({ customJurisdiction: e.target.value })}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label>Dispute Resolution</Label>
            <RadioGroup
              value={data.disputeResolution || "mediation"}
              onValueChange={(value) => updateData({ disputeResolution: value })}
              className="pt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mediation" id="mediation" />
                <Label htmlFor="mediation">Mediation First</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="arbitration" id="arbitration" />
                <Label htmlFor="arbitration">Binding Arbitration</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="litigation" id="litigation" />
                <Label htmlFor="litigation">Court Litigation</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
        
        <div className="space-y-3">
          <Label>Regulatory Compliance</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {complianceOptions.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`compliance-${option.id}`}
                  checked={(data.complianceOptions || []).includes(option.id)}
                  onCheckedChange={() => toggleComplianceOption(option.id)}
                />
                <label
                  htmlFor={`compliance-${option.id}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-3">
          <Label>Fraud Detection Rules</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {fraudDetectionOptions.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`fraud-${option.id}`}
                  checked={(data.fraudDetectionOptions || []).includes(option.id)}
                  onCheckedChange={() => toggleFraudDetectionOption(option.id)}
                />
                <label
                  htmlFor={`fraud-${option.id}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="permitted-territories">Permitted Territories</Label>
              <Select
                value={data.territoryType || "global"}
                onValueChange={(value) => updateData({ territoryType: value })}
              >
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="include">Include Only</SelectItem>
                  <SelectItem value="exclude">Exclude</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Textarea
              id="permitted-territories"
              placeholder={data.territoryType === "global" ? "Global (all territories)" : 
                data.territoryType === "include" ? "E.g., United States, Canada, Mexico" : 
                "E.g., North Korea, Iran, Syria"}
              value={data.permittedTerritories || ""}
              onChange={(e) => updateData({ permittedTerritories: e.target.value })}
              className="h-20"
              disabled={data.territoryType === "global"}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Geo-Restrictions</Label>
            <div className="grid grid-cols-1 gap-1.5">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="geo-blocking"
                  checked={data.geoBlockingRequired || false}
                  onCheckedChange={(checked) => updateData({ geoBlockingRequired: checked })}
                />
                <label
                  htmlFor="geo-blocking"
                  className="text-sm font-medium leading-none"
                >
                  Enable geo-blocking for restricted territories
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="manual-audits"
                  checked={data.manualAuditsAllowed || false}
                  onCheckedChange={(checked) => updateData({ manualAuditsAllowed: checked })}
                />
                <label
                  htmlFor="manual-audits"
                  className="text-sm font-medium leading-none"
                >
                  Allow manual compliance audits
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="audit-trail"
                  checked={data.auditTrailEnabled || false}
                  onCheckedChange={(checked) => updateData({ auditTrailEnabled: checked })}
                />
                <label
                  htmlFor="audit-trail"
                  className="text-sm font-medium leading-none"
                >
                  Enable audit trail (timestamps, IP addresses)
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceSection;
