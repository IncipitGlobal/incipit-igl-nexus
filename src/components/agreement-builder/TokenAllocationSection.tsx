
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Trash, Plus } from "lucide-react";

interface TokenAllocationSectionProps {
  data: any;
  updateData: (data: any) => void;
  partners: string[];
  primaryOwner: string;
}

const TokenAllocationSection: React.FC<TokenAllocationSectionProps> = ({ 
  data, 
  updateData, 
  partners, 
  primaryOwner 
}) => {
  const [brandAllocation, setBrandAllocation] = useState({ brand: "", percentage: 0 });
  const [revenueStream, setRevenueStream] = useState("");

  const monetizationMethods = [
    { value: "licensing", label: "Licensing" },
    { value: "direct-sales", label: "Direct Sales" },
    { value: "advertising", label: "Advertising" },
    { value: "subscription", label: "Subscription" },
    { value: "freemium", label: "Freemium" }
  ];

  const revenueStreamOptions = [
    "Retail Sales", 
    "Digital Merchandise", 
    "Brand Collaborations", 
    "Content Licensing", 
    "Events & Experiences", 
    "Mobile Apps", 
    "Subscriptions"
  ];

  const revenueTrackingSources = [
    { value: "manual", label: "Manual Entry" },
    { value: "shopify", label: "Shopify Integration" },
    { value: "woocommerce", label: "WooCommerce Integration" },
    { value: "stripe", label: "Stripe Integration" },
    { value: "custom-api", label: "Custom API Integration" }
  ];

  const paymentSchedules = [
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "biannually", label: "Bi-Annually" },
    { value: "annually", label: "Annually" }
  ];

  const handleAddBrandAllocation = () => {
    if (brandAllocation.brand && brandAllocation.percentage > 0) {
      updateData({
        brandAllocations: [
          ...data.brandAllocations,
          { ...brandAllocation }
        ]
      });
      setBrandAllocation({ brand: "", percentage: 0 });
    }
  };

  const handleRemoveBrandAllocation = (index: number) => {
    const updatedAllocations = [...data.brandAllocations];
    updatedAllocations.splice(index, 1);
    updateData({ brandAllocations: updatedAllocations });
  };

  const handleAddRevenueStream = () => {
    if (revenueStream && !data.revenueStreamTypes.includes(revenueStream)) {
      updateData({
        revenueStreamTypes: [...data.revenueStreamTypes, revenueStream]
      });
      setRevenueStream("");
    }
  };

  const handleRemoveRevenueStream = (stream: string) => {
    updateData({
      revenueStreamTypes: data.revenueStreamTypes.filter((s: string) => s !== stream)
    });
  };

  // Calculate total allocation percentage
  const totalAllocation = data.brandAllocations.reduce(
    (sum: number, item: any) => sum + item.percentage, 
    0
  );

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Token Allocation & Revenue Settings</h3>
      
      {/* Brand Allocations */}
      <div className="space-y-4">
        <h4 className="text-md font-medium">Brand Token Allocations</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="brand">Brand/Partner</Label>
            <Select 
              value={brandAllocation.brand} 
              onValueChange={(value) => setBrandAllocation({...brandAllocation, brand: value})}
            >
              <SelectTrigger id="brand">
                <SelectValue placeholder="Select brand/partner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={primaryOwner || "Primary Owner"}>{primaryOwner || "Primary Owner"}</SelectItem>
                {partners.map((partner) => (
                  <SelectItem key={partner} value={partner}>{partner}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="allocation-percent">Allocation (%)</Label>
            <div className="flex items-center space-x-2">
              <Input 
                id="allocation-percent"
                type="number" 
                min="1"
                max="100"
                value={brandAllocation.percentage}
                onChange={(e) => setBrandAllocation({
                  ...brandAllocation, 
                  percentage: parseInt(e.target.value) || 0
                })}
                className="w-20"
              />
              <span>%</span>
              <Button 
                type="button" 
                onClick={handleAddBrandAllocation} 
                variant="outline"
                size="sm"
                disabled={!brandAllocation.brand || brandAllocation.percentage <= 0 || brandAllocation.percentage > 100}
              >
                <Plus className="h-4 w-4 mr-1" /> Add
              </Button>
            </div>
          </div>
        </div>

        {/* Allocation summary */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Current Allocations</span>
            <Badge variant={totalAllocation === 100 ? "success" : "outline"}>
              Total: {totalAllocation}%
            </Badge>
          </div>
          
          {data.brandAllocations.length > 0 ? (
            <div className="space-y-2">
              {data.brandAllocations.map((allocation: any, index: number) => (
                <div key={index} className="flex justify-between items-center bg-gray-50 dark:bg-gray-800 p-2 rounded">
                  <span>{allocation.brand}</span>
                  <div className="flex items-center">
                    <Badge variant="secondary">{allocation.percentage}%</Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleRemoveBrandAllocation(index)}
                    >
                      <Trash className="h-4 w-4 text-gray-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-500 italic p-2 border border-dashed rounded">
              No allocations added yet
            </div>
          )}
        </div>
      </div>

      {/* Monetization Method */}
      <div className="space-y-2">
        <Label htmlFor="monetization-method">Monetization Method</Label>
        <Select 
          value={data.monetizationMethod} 
          onValueChange={(value) => updateData({ monetizationMethod: value })}
        >
          <SelectTrigger id="monetization-method">
            <SelectValue placeholder="Select monetization method" />
          </SelectTrigger>
          <SelectContent>
            {monetizationMethods.map((method) => (
              <SelectItem key={method.value} value={method.value}>{method.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Revenue Stream Types */}
      <div className="space-y-2">
        <Label>Expected Revenue Streams</Label>
        <div className="flex flex-wrap gap-2 mb-2">
          {data.revenueStreamTypes.map((stream: string) => (
            <Badge key={stream} variant="secondary" className="flex items-center gap-1">
              {stream}
              <button 
                onClick={() => handleRemoveRevenueStream(stream)}
                className="ml-1 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          ))}
        </div>
        
        <div className="flex gap-2">
          <Select value={revenueStream} onValueChange={setRevenueStream}>
            <SelectTrigger className="flex-grow">
              <SelectValue placeholder="Select revenue stream" />
            </SelectTrigger>
            <SelectContent>
              {revenueStreamOptions
                .filter(option => !data.revenueStreamTypes.includes(option))
                .map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))
              }
            </SelectContent>
          </Select>
          <Button 
            variant="outline" 
            onClick={handleAddRevenueStream}
            disabled={!revenueStream}
          >
            <Plus className="h-4 w-4 mr-1" />Add
          </Button>
        </div>
      </div>

      {/* Royalty to Token Holders */}
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <Label htmlFor="royalty-slider">Royalty % to Token Holders</Label>
            <span className="text-sm font-semibold">{data.royaltyToTokenHolders}%</span>
          </div>
          <Slider
            id="royalty-slider"
            value={[parseInt(data.royaltyToTokenHolders)]}
            onValueChange={(value) => updateData({ royaltyToTokenHolders: value[0].toString() })}
            max={30}
            step={1}
            className="py-4"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>0%</span>
            <span>15%</span>
            <span>30%</span>
          </div>
        </div>
      </div>

      {/* Royalty Payment Schedule */}
      <div className="space-y-2">
        <Label>Royalty Payment Schedule</Label>
        <RadioGroup 
          value={data.royaltyPaymentSchedule} 
          onValueChange={(value) => updateData({ royaltyPaymentSchedule: value })}
          className="flex flex-wrap gap-4"
        >
          {paymentSchedules.map((schedule) => (
            <div key={schedule.value} className="flex items-center space-x-2">
              <RadioGroupItem value={schedule.value} id={`schedule-${schedule.value}`} />
              <Label htmlFor={`schedule-${schedule.value}`} className="cursor-pointer">
                {schedule.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Revenue Tracking Source */}
      <div className="space-y-2">
        <Label htmlFor="revenue-tracking">Revenue Tracking Source</Label>
        <Select 
          value={data.revenueTrackingSource} 
          onValueChange={(value) => updateData({ revenueTrackingSource: value })}
        >
          <SelectTrigger id="revenue-tracking">
            <SelectValue placeholder="Select tracking source" />
          </SelectTrigger>
          <SelectContent>
            {revenueTrackingSources.map((source) => (
              <SelectItem key={source.value} value={source.value}>{source.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Additional options */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="resell-toggle">Can Tokens Be Resold?</Label>
            <p className="text-sm text-muted-foreground">Allow token holders to sell their tokens</p>
          </div>
          <Switch
            id="resell-toggle"
            checked={data.canTokensBeResold}
            onCheckedChange={(checked) => updateData({ canTokensBeResold: checked })}
          />
        </div>

        {data.canTokensBeResold && (
          <div className="space-y-2">
            <Label htmlFor="transfer-conditions">Token Transfer Conditions</Label>
            <Textarea
              id="transfer-conditions"
              placeholder="Define any conditions or restrictions on token transfers..."
              className="h-24"
              value={data.transferConditions}
              onChange={(e) => updateData({ transferConditions: e.target.value })}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TokenAllocationSection;
