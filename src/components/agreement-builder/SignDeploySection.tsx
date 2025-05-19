
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FileText, Check, UserCheck } from "lucide-react";

interface SignDeploySectionProps {
  data: any;
  updateData: (data: any) => void;
  formData: any;
}

const SignDeploySection: React.FC<SignDeploySectionProps> = ({ data, updateData, formData }) => {
  const [signatures, setSignatures] = useState<{[key: string]: boolean}>({});
  
  // Collect all parties that need to sign
  const getParties = () => {
    const parties = [];
    
    // Add primary owner
    if (formData.general?.primaryOwner) {
      parties.push({
        name: formData.general.primaryOwner,
        role: "Primary Owner",
        signed: signatures[formData.general.primaryOwner]
      });
    }
    
    // Add co-brand partners
    if (formData.partnership?.isCobranded && formData.partnership?.cobrands) {
      formData.partnership.cobrands.forEach((partner: string) => {
        parties.push({
          name: partner,
          role: "Co-Brand Partner",
          signed: signatures[partner]
        });
      });
    }
    
    return parties;
  };
  
  const handleSignature = (partyName: string) => {
    const updatedSignatures = { ...signatures };
    updatedSignatures[partyName] = !updatedSignatures[partyName];
    setSignatures(updatedSignatures);
    
    // Check if all parties have signed
    const allSigned = getParties().every(party => 
      updatedSignatures[party.name] === true
    );
    
    updateData({ 
      allPartiesSigned: allSigned,
      signatures: updatedSignatures
    });
  };
  
  const parties = getParties();
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Sign & Deploy Agreement</h3>
      <p className="text-sm text-gray-500">
        Finalize your agreement with digital signatures and deploy it to the platform.
      </p>
      
      <div className="space-y-5">
        <div className="space-y-3">
          <Label>Required Signatures</Label>
          <div className="space-y-3 rounded-md border p-4">
            {parties.length > 0 ? (
              parties.map((party, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{party.name}</p>
                    <p className="text-sm text-gray-500">{party.role}</p>
                  </div>
                  <Button
                    variant={party.signed ? "default" : "outline"}
                    className={party.signed ? "bg-green-600 hover:bg-green-700" : ""}
                    size="sm"
                    onClick={() => handleSignature(party.name)}
                  >
                    {party.signed ? (
                      <>
                        <Check className="mr-1 h-4 w-4" /> Signed
                      </>
                    ) : (
                      <>
                        <UserCheck className="mr-1 h-4 w-4" /> Sign
                      </>
                    )}
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-amber-500 text-sm">
                Please add the primary owner and any co-brand partners in the previous sections
              </p>
            )}
          </div>
        </div>
        
        <div className="space-y-3">
          <Label>Deployment Trigger</Label>
          <RadioGroup 
            value={data.deploymentTrigger || "immediate"}
            onValueChange={(value) => updateData({ deploymentTrigger: value })}
            className="pt-1"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="immediate" id="immediate" />
              <Label htmlFor="immediate">Immediate (Upon Final Signature)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="wallet" id="wallet-activation" />
              <Label htmlFor="wallet-activation">Wallet Activation</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="listing" id="ip-listing" />
              <Label htmlFor="ip-listing">IP Listing Publication</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="api" id="royalty-api" />
              <Label htmlFor="royalty-api">Royalty API Schedule</Label>
            </div>
          </RadioGroup>
        </div>
        
        <div className="space-y-3 pt-2">
          <div className="flex items-center space-x-2">
            <Switch 
              id="store-hash" 
              checked={data.storeAgreementHash || false}
              onCheckedChange={(checked) => updateData({ storeAgreementHash: checked })}
            />
            <Label htmlFor="store-hash">Store Agreement Hash</Label>
          </div>
          <p className="text-xs text-gray-500 pl-10">
            Creates and stores a unique hash of the agreement for future verification
          </p>
        </div>
        
        <div className="mt-6 space-y-3">
          <div className="p-4 border rounded-lg bg-muted/50">
            <div className="flex items-start space-x-2">
              <Checkbox 
                id="terms-accepted"
                checked={data.termsAccepted || false}
                onCheckedChange={(checked) => updateData({ termsAccepted: !!checked })}
                className="mt-1"
              />
              <div>
                <Label htmlFor="terms-accepted" className="font-medium">Final Terms Acceptance</Label>
                <p className="text-sm text-gray-500 mt-1">
                  I confirm that this agreement accurately represents the terms agreed upon by all parties.
                  I understand this will be a legally binding agreement upon deployment. All parties listed
                  have given their consent to enter into this agreement.
                </p>
              </div>
            </div>
          </div>
          
          <Button 
            className="w-full bg-purple-600 hover:bg-purple-700"
            disabled={!data.termsAccepted || !data.allPartiesSigned}
          >
            <FileText className="mr-2 h-4 w-4" /> 
            Generate & Deploy Agreement
          </Button>
          
          {(!data.termsAccepted || !data.allPartiesSigned) && (
            <p className="text-center text-sm text-amber-600">
              {!data.allPartiesSigned ? "All parties must sign before deployment" : ""}
              {!data.allPartiesSigned && !data.termsAccepted ? " and " : ""}
              {!data.termsAccepted ? "You must accept the terms" : ""}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignDeploySection;
