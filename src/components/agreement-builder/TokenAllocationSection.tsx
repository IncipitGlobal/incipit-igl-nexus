
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Plus, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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
  const [totalAllocation, setTotalAllocation] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalRoyalty, setTotalRoyalty] = useState(0);
  
  const payoutTriggers = [
    { value: "manual", label: "Manual" },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "milestone", label: "On Sales Milestone" }
  ];
  
  const revenueStreamTypes = [
    { id: "licensing", label: "Licensing" },
    { id: "product_sales", label: "Product Sales" },
    { id: "direct_sales", label: "Direct Sales" },
    { id: "token_resale", label: "Token Resale" },
    { id: "subscriptions", label: "Subscriptions" },
    { id: "advertising", label: "Advertising" },
    { id: "nft_sales", label: "NFT Sales" },
    { id: "digital_merch", label: "Digital Merchandise" },
    { id: "brand_collab", label: "Brand Collaboration" }
  ];
  
  const taxHandlingEntities = [
    primaryOwner,
    ...partners
  ];
  
  const revenueTrackingSources = [
    { value: "manual", label: "Manual Entry" },
    { value: "shopify", label: "Shopify" },
    { value: "woocommerce", label: "WooCommerce" },
    { value: "amazon", label: "Amazon" },
    { value: "etsy", label: "Etsy" },
    { value: "other", label: "Other" }
  ];
  
  const monetizationMethods = [
    { value: "licensing", label: "Licensing" },
    { value: "direct_sales", label: "Direct Sales" },
    { value: "advertising", label: "Advertising" },
    { value: "subscription", label: "Subscription" },
    { value: "freemium", label: "Freemium" },
    { value: "other", label: "Other" }
  ];
  
  // Initialize brand allocations with primary owner and partners
  useEffect(() => {
    if (data.brandAllocations.length === 0 && primaryOwner) {
      const initialAllocations = [];
      const initialRevenueShares = [];
      const initialRoyaltySplit = [];
      
      // Add primary owner
      if (primaryOwner) {
        initialAllocations.push({
          brand: primaryOwner,
          percentage: partners.length > 0 ? 50 : 100
        });
        
        initialRevenueShares.push({
          brand: primaryOwner,
          percentage: partners.length > 0 ? 50 : 100
        });
        
        initialRoyaltySplit.push({
          brand: primaryOwner,
          primarySales: partners.length > 0 ? 50 : 100,
          secondarySales: partners.length > 0 ? 50 : 100
        });
      }
      
      // Add partners with equal distribution of remaining percentage
      if (partners.length > 0) {
        const partnerPercentage = 50 / partners.length;
        partners.forEach(partner => {
          initialAllocations.push({
            brand: partner,
            percentage: partnerPercentage
          });
          
          initialRevenueShares.push({
            brand: partner,
            percentage: partnerPercentage
          });
          
          initialRoyaltySplit.push({
            brand: partner,
            primarySales: partnerPercentage,
            secondarySales: partnerPercentage
          });
        });
      }
      
      updateData({ 
        brandAllocations: initialAllocations,
        revenueShares: initialRevenueShares,
        royaltySplit: initialRoyaltySplit,
        monetizationMethod: "licensing",
        royaltyToTokenHolders: "5",
        royaltyPaymentSchedule: "monthly",
        revenueTrackingSource: "manual"
      });
    }
  }, [primaryOwner, partners]);
  
  // Calculate totals when data changes
  useEffect(() => {
    let allocationTotal = 0;
    let revenueTotal = 0;
    let royaltyPrimaryTotal = 0;
    
    data.brandAllocations.forEach((allocation: any) => {
      allocationTotal += parseFloat(allocation.percentage) || 0;
    });
    
    data.revenueShares.forEach((revenue: any) => {
      revenueTotal += parseFloat(revenue.percentage) || 0;
    });
    
    if (data.royaltySplit) {
      data.royaltySplit.forEach((royalty: any) => {
        royaltyPrimaryTotal += parseFloat(royalty.primarySales) || 0;
      });
    }
    
    setTotalAllocation(allocationTotal);
    setTotalRevenue(revenueTotal);
    setTotalRoyalty(royaltyPrimaryTotal);
  }, [data.brandAllocations, data.revenueShares, data.royaltySplit]);
  
  const updateAllocation = (index: number, value: string) => {
    const updatedAllocations = [...data.brandAllocations];
    updatedAllocations[index].percentage = value;
    updateData({ brandAllocations: updatedAllocations });
  };
  
  const updateRevenueShare = (index: number, value: string) => {
    const updatedRevenue = [...data.revenueShares];
    updatedRevenue[index].percentage = value;
    updateData({ revenueShares: updatedRevenue });
  };
  
  const updateRoyaltySplit = (index: number, field: string, value: string) => {
    const updatedRoyalty = [...data.royaltySplit];
    updatedRoyalty[index][field] = value;
    updateData({ royaltySplit: updatedRoyalty });
  };
  
  const toggleRevenueStreamType = (type: string) => {
    if (data.revenueStreamTypes.includes(type)) {
      updateData({
        revenueStreamTypes: data.revenueStreamTypes.filter((t: string) => t !== type)
      });
    } else {
      updateData({
        revenueStreamTypes: [...data.revenueStreamTypes, type]
      });
    }
  };
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Token Allocation & Revenue Rules</h3>
      <p className="text-sm text-gray-500">
        Define how tokens and revenue are distributed among stakeholders.
      </p>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Token Allocation Percentage per Brand</Label>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Brand/Entity</TableHead>
                <TableHead>Token %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.brandAllocations.map((allocation: any, index: number) => (
                <TableRow key={`alloc-${index}`}>
                  <TableCell>{allocation.brand}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={allocation.percentage}
                      onChange={(e) => updateAllocation(index, e.target.value)}
                      className="w-20"
                    />
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="font-medium">Total</TableCell>
                <TableCell className={totalAllocation !== 100 ? "font-bold text-red-500" : "font-bold"}>
                  {totalAllocation}%
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          {totalAllocation !== 100 && (
            <Alert variant="destructive" className="mt-2">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Token allocation must total exactly 100%.
              </AlertDescription>
            </Alert>
          )}
        </div>
        
        <div className="space-y-2">
          <Label>Revenue Share Percentage per Brand</Label>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Brand/Entity</TableHead>
                <TableHead>Revenue %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.revenueShares.map((share: any, index: number) => (
                <TableRow key={`rev-${index}`}>
                  <TableCell>{share.brand}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={share.percentage}
                      onChange={(e) => updateRevenueShare(index, e.target.value)}
                      className="w-20"
                    />
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="font-medium">Total</TableCell>
                <TableCell className={totalRevenue !== 100 ? "font-bold text-red-500" : "font-bold"}>
                  {totalRevenue}%
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          {totalRevenue !== 100 && (
            <Alert variant="destructive" className="mt-2">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Revenue share must total exactly 100%.
              </AlertDescription>
            </Alert>
          )}
        </div>
        
        <div className="space-y-2">
          <Label>Royalty Split</Label>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Brand/Entity</TableHead>
                <TableHead>Primary Sales %</TableHead>
                <TableHead>Secondary Sales %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.royaltySplit && data.royaltySplit.map((royalty: any, index: number) => (
                <TableRow key={`roy-${index}`}>
                  <TableCell>{royalty.brand}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={royalty.primarySales}
                      onChange={(e) => updateRoyaltySplit(index, "primarySales", e.target.value)}
                      className="w-20"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={royalty.secondarySales}
                      onChange={(e) => updateRoyaltySplit(index, "secondarySales", e.target.value)}
                      className="w-20"
                    />
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="font-medium">Total</TableCell>
                <TableCell className={totalRoyalty !== 100 ? "font-bold text-red-500" : "font-bold"}>
                  {totalRoyalty}%
                </TableCell>
                <TableCell>-</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          {totalRoyalty !== 100 && (
            <Alert variant="destructive" className="mt-2">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Primary sales royalty split must total exactly 100%.
              </AlertDescription>
            </Alert>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Monetization Method</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-1">
                    <Label>Monetization Method</Label>
                    <Info className="h-3 w-3 text-gray-400" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-60">The primary method for generating revenue from this tokenized IP</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Select 
              value={data.monetizationMethod}
              onValueChange={(value) => updateData({ monetizationMethod: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select monetization method" />
              </SelectTrigger>
              <SelectContent>
                {monetizationMethods.map(method => (
                  <SelectItem key={method.value} value={method.value}>
                    {method.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Royalty % to Token Holders</Label>
            <Input 
              type="number" 
              min="0" 
              max="100"
              value={data.royaltyToTokenHolders} 
              onChange={(e) => updateData({ royaltyToTokenHolders: e.target.value })}
              className="w-full"
              placeholder="e.g., 5%"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Payout Trigger</Label>
            <Select 
              value={data.payoutTrigger}
              onValueChange={(value) => updateData({ payoutTrigger: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select payout trigger" />
              </SelectTrigger>
              <SelectContent>
                {payoutTriggers.map(trigger => (
                  <SelectItem key={trigger.value} value={trigger.value}>
                    {trigger.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label>Tax Handling Entity</Label>
            <Select 
              value={data.taxHandlingEntity}
              onValueChange={(value) => updateData({ taxHandlingEntity: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select entity for tax compliance" />
              </SelectTrigger>
              <SelectContent>
                {taxHandlingEntities.map(entity => (
                  <SelectItem key={entity} value={entity}>
                    {entity}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Royalty Payment Schedule</Label>
          <RadioGroup 
            value={data.royaltyPaymentSchedule} 
            onValueChange={(value) => updateData({ royaltyPaymentSchedule: value })}
            className="flex flex-row space-x-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="monthly" id="monthly" />
              <Label htmlFor="monthly">Monthly</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="quarterly" id="quarterly" />
              <Label htmlFor="quarterly">Quarterly</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>Revenue Tracking Source</Label>
          <Select 
            value={data.revenueTrackingSource}
            onValueChange={(value) => updateData({ revenueTrackingSource: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select revenue tracking source" />
            </SelectTrigger>
            <SelectContent>
              {revenueTrackingSources.map(source => (
                <SelectItem key={source.value} value={source.value}>
                  {source.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label>Expected Revenue Streams</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {revenueStreamTypes.map(type => (
              <div key={type.id} className="flex items-center space-x-2">
                <Checkbox 
                  id={`stream-${type.id}`}
                  checked={data.revenueStreamTypes.includes(type.id)}
                  onCheckedChange={() => toggleRevenueStreamType(type.id)}
                />
                <label
                  htmlFor={`stream-${type.id}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {type.label}
                </label>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Switch 
              checked={data.canTokensBeResold}
              onCheckedChange={(checked) => updateData({ canTokensBeResold: checked })}
              id="transfer-toggle"
            />
            <Label htmlFor="transfer-toggle">Tokens can be resold/transferred</Label>
          </div>
          
          {data.canTokensBeResold && (
            <div className="pl-6 mt-2 space-y-2">
              <Label htmlFor="transferConditions">Transfer Conditions</Label>
              <Input 
                id="transferConditions" 
                placeholder="Define any conditions for token transfer"
                value={data.transferConditions}
                onChange={(e) => updateData({ transferConditions: e.target.value })}
              />
              <p className="text-xs text-gray-500">
                Specify any limitations, approval requirements, or conditions for token transfers
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TokenAllocationSection;
