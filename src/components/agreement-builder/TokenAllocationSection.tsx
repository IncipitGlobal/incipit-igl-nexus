
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Plus } from "lucide-react";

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
  
  const payoutTriggers = [
    { value: "manual", label: "Manual" },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "milestone", label: "On Sales Milestone" }
  ];
  
  const revenueStreamTypes = [
    { id: "licensing", label: "Licensing" },
    { id: "product_sales", label: "Product Sales" },
    { id: "token_resale", label: "Token Resale" },
    { id: "subscriptions", label: "Subscriptions" },
    { id: "nft_sales", label: "NFT Sales" }
  ];
  
  const taxHandlingEntities = [
    primaryOwner,
    ...partners
  ];
  
  // Initialize brand allocations with primary owner and partners
  useEffect(() => {
    if (data.brandAllocations.length === 0 && primaryOwner) {
      const initialAllocations = [];
      const initialRevenueShares = [];
      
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
        });
      }
      
      updateData({ 
        brandAllocations: initialAllocations,
        revenueShares: initialRevenueShares
      });
    }
  }, [primaryOwner, partners]);
  
  // Calculate totals when data changes
  useEffect(() => {
    let allocationTotal = 0;
    let revenueTotal = 0;
    
    data.brandAllocations.forEach((allocation: any) => {
      allocationTotal += parseFloat(allocation.percentage) || 0;
    });
    
    data.revenueShares.forEach((revenue: any) => {
      revenueTotal += parseFloat(revenue.percentage) || 0;
    });
    
    setTotalAllocation(allocationTotal);
    setTotalRevenue(revenueTotal);
  }, [data.brandAllocations, data.revenueShares]);
  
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
      <h3 className="text-lg font-semibold">Token Allocation Rules</h3>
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
          {totalAllocation !== totalRevenue && (
            <Alert className="mt-2 border-amber-500">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <AlertDescription>
                Token allocation and revenue share percentages are different. This is allowed but may require additional legal consideration.
              </AlertDescription>
            </Alert>
          )}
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
          <Label>Revenue Stream Types</Label>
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
