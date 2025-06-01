
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

interface LicensingDetailsSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const LicensingDetailsSection: React.FC<LicensingDetailsSectionProps> = ({ data, updateData }) => {
  const usageRegions = [
    "Global (Worldwide)",
    "North America",
    "Europe",
    "European Union Only",
    "Asia-Pacific",
    "Latin America",
    "Africa",
    "Australia/Oceania",
    "United States Only",
    "Custom (Specify)"
  ];
  
  const licenseeTypes = [
    "Individual",
    "Small Business",
    "Enterprise",
    "Non-Profit",
    "Educational",
    "Government"
  ];
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Licensing Rules & Details</h3>
      <p className="text-sm text-gray-500">
        Define the specific licensing terms for this tokenized IP.
      </p>
      
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="licensee-type">Target Licensee Type</Label>
            <Select
              value={data.licenseeType || ""}
              onValueChange={(value) => updateData({ licenseeType: value })}
            >
              <SelectTrigger id="licensee-type">
                <SelectValue placeholder="Select licensee type" />
              </SelectTrigger>
              <SelectContent>
                {licenseeTypes.map((type) => (
                  <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, '-')}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="usage-region">Usage Region</Label>
            <Select
              value={data.usageRegion || ""}
              onValueChange={(value) => updateData({ usageRegion: value })}
            >
              <SelectTrigger id="usage-region">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                {usageRegions.map((region) => (
                  <SelectItem key={region} value={region.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {data.usageRegion === "custom-specify" && (
            <div className="space-y-2 col-span-2">
              <Label htmlFor="custom-region">Custom Region Details</Label>
              <Input
                id="custom-region"
                placeholder="E.g., United States, Canada, and Japan only"
                value={data.customRegion || ""}
                onChange={(e) => updateData({ customRegion: e.target.value })}
              />
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <Label>License Duration</Label>
            <RadioGroup
              value={data.licenseDurationType || "fixed"}
              onValueChange={(value) => updateData({ licenseDurationType: value })}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fixed" id="fixed-term" />
                <Label htmlFor="fixed-term">Fixed Term</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="perpetual" id="perpetual" />
                <Label htmlFor="perpetual">Perpetual</Label>
              </div>
            </RadioGroup>
          </div>
          
          {data.licenseDurationType === "fixed" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {data.licenseStartDate ? (
                          format(data.licenseStartDate, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={data.licenseStartDate}
                        onSelect={(date) => updateData({ licenseStartDate: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {data.licenseEndDate ? (
                          format(data.licenseEndDate, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={data.licenseEndDate}
                        onSelect={(date) => updateData({ licenseEndDate: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="auto-renewal"
                  checked={data.autoRenewal || false}
                  onCheckedChange={(checked) => updateData({ autoRenewal: checked })}
                />
                <label
                  htmlFor="auto-renewal"
                  className="text-sm font-medium leading-none"
                >
                  Enable Auto-Renewal
                </label>
              </div>
            </div>
          )}
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch 
              id="derivative-licensing"
              checked={data.allowDerivativeLicensing || false}
              onCheckedChange={(checked) => updateData({ allowDerivativeLicensing: checked })}
            />
            <Label htmlFor="derivative-licensing">Allow Derivative Licensing</Label>
          </div>
          
          {data.allowDerivativeLicensing && (
            <div className="pl-6 space-y-3 border-l-2 border-gray-200">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="approval-required"
                  checked={data.derivativeApprovalRequired || false}
                  onCheckedChange={(checked) => updateData({ derivativeApprovalRequired: checked })}
                />
                <label
                  htmlFor="approval-required"
                  className="text-sm font-medium leading-none"
                >
                  Require Approval for Derivatives
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="original-attribution"
                  checked={data.originalAttribution || false}
                  onCheckedChange={(checked) => updateData({ originalAttribution: checked })}
                />
                <label
                  htmlFor="original-attribution"
                  className="text-sm font-medium leading-none"
                >
                  Require Attribution to Original IP
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="royalty-sharing"
                  checked={data.derivativeRoyaltySharing || false}
                  onCheckedChange={(checked) => updateData({ derivativeRoyaltySharing: checked })}
                />
                <label
                  htmlFor="royalty-sharing"
                  className="text-sm font-medium leading-none"
                >
                  Enable Royalty Sharing for Derivatives
                </label>
              </div>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Switch 
              id="licensee-approval" 
              checked={data.licenseeApprovalRequired || false}
              onCheckedChange={(checked) => updateData({ licenseeApprovalRequired: checked })}
            />
            <Label htmlFor="licensee-approval">Licensee Approval Required</Label>
          </div>
          <p className="text-xs text-gray-500 pl-10">When enabled, each new licensee must be individually approved</p>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Switch 
              id="storage-redemption" 
              checked={data.hasPhysicalComponent || false}
              onCheckedChange={(checked) => updateData({ hasPhysicalComponent: checked })}
            />
            <Label htmlFor="storage-redemption">Physical Component/Redemption</Label>
          </div>
          
          {data.hasPhysicalComponent && (
            <div className="pt-2">
              <Label htmlFor="redemption-details">Storage/Redemption Details</Label>
              <textarea
                id="redemption-details"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1.5"
                placeholder="Details about warehouse location, delivery options, redemption process, etc."
                value={data.redemptionDetails || ""}
                onChange={(e) => updateData({ redemptionDetails: e.target.value })}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LicensingDetailsSection;
