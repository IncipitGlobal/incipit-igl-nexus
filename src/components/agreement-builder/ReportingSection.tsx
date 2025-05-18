
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Upload, CheckCircle2 } from "lucide-react";

interface ReportingSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const ReportingSection: React.FC<ReportingSectionProps> = ({ data, updateData }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      updateData({ contractDocument: e.target.files[0] });
    }
  };
  
  const toggleTermsAccepted = () => {
    updateData({ termsAccepted: !data.termsAccepted });
  };
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Reporting & Monitoring</h3>
      <p className="text-sm text-gray-500">
        Define how the IP will be tracked, monitored, and reported on.
      </p>
      
      <div className="space-y-6">
        <div className="flex items-center justify-between py-3 border-b">
          <div>
            <Label htmlFor="fan-metrics-toggle" className="font-medium">Track Fan Metrics</Label>
            <p className="text-sm text-gray-500">Enable analytics integration</p>
          </div>
          <Switch 
            checked={data.trackFanMetrics}
            onCheckedChange={(checked) => updateData({ trackFanMetrics: checked })}
            id="fan-metrics-toggle"
          />
        </div>
        
        <div className="flex items-center justify-between py-3 border-b">
          <div>
            <Label htmlFor="sales-integration-toggle" className="font-medium">Sales Integration</Label>
            <p className="text-sm text-gray-500">Connect to sales platforms</p>
          </div>
          <Switch 
            checked={data.salesIntegration}
            onCheckedChange={(checked) => updateData({ salesIntegration: checked })}
            id="sales-integration-toggle"
          />
        </div>
        
        <div className="space-y-2">
          <Label>Contract Document Upload</Label>
          <div className="border-2 border-dashed rounded-lg p-6 text-center">
            <input
              type="file"
              id="document-upload"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
            {!selectedFile ? (
              <label htmlFor="document-upload" className="cursor-pointer">
                <div className="flex flex-col items-center space-y-2">
                  <Upload className="h-8 w-8 text-gray-400" />
                  <span className="text-sm font-medium">Click to upload legal agreement</span>
                  <span className="text-xs text-gray-400">PDF, DOC or DOCX up to 10MB</span>
                </div>
              </label>
            ) : (
              <div className="flex flex-col items-center space-y-2">
                <CheckCircle2 className="h-8 w-8 text-green-500" />
                <span className="text-sm font-medium">{selectedFile.name}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedFile(null);
                    updateData({ contractDocument: null });
                  }}
                >
                  Remove
                </Button>
              </div>
            )}
          </div>
        </div>
        
        <div className="p-4 border rounded-lg bg-muted/50">
          <div className="flex items-start space-x-2">
            <Checkbox 
              id="terms-accepted"
              checked={data.termsAccepted}
              onCheckedChange={toggleTermsAccepted}
              className="mt-1"
            />
            <div>
              <Label htmlFor="terms-accepted" className="font-medium">Terms & Conditions Acceptance</Label>
              <p className="text-sm text-gray-500 mt-1">
                I acknowledge that this agreement will be legally binding upon all parties listed within it. 
                All details provided are accurate to the best of my knowledge, and I have authority to enter 
                into this agreement on behalf of my organization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportingSection;
