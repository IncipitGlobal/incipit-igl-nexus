
import React from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface TokenTransferSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const TokenTransferSection: React.FC<TokenTransferSectionProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Token Transfer & Resale Rules</h3>
      <p className="text-sm text-gray-500">
        Define how tokens can be transferred, resold, and what restrictions apply to these transactions.
      </p>
      
      <div className="space-y-5">
        <div className="space-y-3">
          <Label>Token Transferability</Label>
          <RadioGroup
            value={data.transferability || "free"}
            onValueChange={(value) => updateData({ transferability: value })}
            className="pt-1"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="free" id="free-transfer" />
              <Label htmlFor="free-transfer">Free Transfer (no restrictions)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="verified" id="verified-wallets" />
              <Label htmlFor="verified-wallets">Only to Verified Wallets</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="approval" id="approval-required" />
              <Label htmlFor="approval-required">Approval Required for Each Transfer</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="none" id="no-transfer" />
              <Label htmlFor="no-transfer">Non-Transferable</Label>
            </div>
          </RadioGroup>
        </div>
        
        {data.transferability !== "none" && (
          <>
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="resale-royalties">Resale Royalties</Label>
                <span className="text-sm font-medium">{data.resaleRoyaltyPercent || 0}%</span>
              </div>
              <Slider
                id="resale-royalties"
                min={0}
                max={50}
                step={1}
                value={[data.resaleRoyaltyPercent || 0]}
                onValueChange={(value) => updateData({ resaleRoyaltyPercent: value[0] })}
                className="py-2"
              />
              <p className="text-xs text-gray-500">Percentage of sales price that goes back to original IP owners on secondary market sales</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="min-holding">Minimum Holding Period (Optional)</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="min-holding"
                    type="number"
                    placeholder="0"
                    min="0"
                    value={data.minHoldingPeriod || ""}
                    onChange={(e) => updateData({ minHoldingPeriod: e.target.value })}
                  />
                  <Select
                    value={data.holdingPeriodUnit || "days"}
                    onValueChange={(value) => updateData({ holdingPeriodUnit: value })}
                  >
                    <SelectTrigger className="w-[110px]">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hours">Hours</SelectItem>
                      <SelectItem value="days">Days</SelectItem>
                      <SelectItem value="weeks">Weeks</SelectItem>
                      <SelectItem value="months">Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-xs text-gray-500">Minimum time a token must be held before resale</p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="max-sales">Maximum Sales Per Period (Optional)</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="max-sales"
                    type="number"
                    placeholder="Unlimited"
                    min="0"
                    value={data.maxSalesPerPeriod || ""}
                    onChange={(e) => updateData({ maxSalesPerPeriod: e.target.value })}
                  />
                  <Select
                    value={data.maxSalesPeriodUnit || "month"}
                    onValueChange={(value) => updateData({ maxSalesPeriodUnit: value })}
                  >
                    <SelectTrigger className="w-[110px]">
                      <SelectValue placeholder="Period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="day">Per Day</SelectItem>
                      <SelectItem value="week">Per Week</SelectItem>
                      <SelectItem value="month">Per Month</SelectItem>
                      <SelectItem value="year">Per Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-xs text-gray-500">Limits how many tokens can be sold in a timeframe</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="resale-logic">Resale Logic Implementation</Label>
              </div>
              <RadioGroup
                value={data.resaleLogicType || "api"}
                onValueChange={(value) => updateData({ resaleLogicType: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="api" id="api-controlled" />
                  <Label htmlFor="api-controlled">API-Controlled (Default)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="contract" id="smart-contract" />
                  <Label htmlFor="smart-contract">Smart Contract (Advanced)</Label>
                </div>
              </RadioGroup>
              <p className="text-xs text-gray-500">How token transfer rules will be enforced</p>
            </div>
          </>
        )}
        
        <div className="pt-2 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <Switch
              id="track-ownership"
              checked={data.trackOwnershipChanges || false}
              onCheckedChange={(checked) => updateData({ trackOwnershipChanges: checked })}
            />
            <Label htmlFor="track-ownership">Track Ownership Changes</Label>
          </div>
          <p className="text-xs text-gray-500 mt-1">Maintain a complete history of token ownership</p>
        </div>
      </div>
    </div>
  );
};

export default TokenTransferSection;
