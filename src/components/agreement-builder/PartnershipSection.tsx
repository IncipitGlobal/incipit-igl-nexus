
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, X } from "lucide-react";

interface PartnershipSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const PartnershipSection: React.FC<PartnershipSectionProps> = ({ data, updateData }) => {
  const [customPartner, setCustomPartner] = useState("");
  
  const partners = [
    "Acme Corporation", 
    "Global Brands", 
    "Tech Innovations", 
    "Fashion Forward", 
    "Digital Dreams", 
    "Creative Studios",
    "Metaverse Holdings"
  ];
  
  const contributionTypes = [
    { id: "creative", label: "Creative" },
    { id: "marketing", label: "Marketing" },
    { id: "distribution", label: "Distribution" },
    { id: "licensing", label: "Licensing" },
    { id: "investment", label: "Investment" }
  ];
  
  const addPartner = (partner: string) => {
    if (!data.cobrands.includes(partner) && partner && data.cobrands.length < 4) {
      updateData({ cobrands: [...data.cobrands, partner] });
    }
  };

  const addCustomPartner = () => {
    if (customPartner && !data.cobrands.includes(customPartner) && data.cobrands.length < 4) {
      addPartner(customPartner);
      setCustomPartner("");
    }
  };
  
  const removePartner = (partnerToRemove: string) => {
    updateData({
      cobrands: data.cobrands.filter((partner: string) => partner !== partnerToRemove)
    });
  };
  
  const toggleContributionType = (type: string) => {
    if (data.contributionTypes.includes(type)) {
      updateData({
        contributionTypes: data.contributionTypes.filter((t: string) => t !== type)
      });
    } else {
      updateData({
        contributionTypes: [...data.contributionTypes, type]
      });
    }
  };
  
  const suggestDescription = () => {
    // Simulate AI-generated description based on selected contribution types
    const types = data.contributionTypes;
    let description = "This co-branded partnership involves ";
    
    if (types.includes("creative")) {
      description += "creative design and concept development";
    }
    
    if (types.includes("marketing")) {
      if (types.includes("creative")) {
        description += ", along with ";
      }
      description += "marketing campaign coordination and brand promotion";
    }
    
    if (types.includes("distribution")) {
      if (types.some(t => ["creative", "marketing"].includes(t))) {
        description += ", and ";
      }
      description += "distribution channel management across global markets";
    }
    
    description += " between " + data.cobrands.join(", ") + ".";
    
    updateData({
      contributionDescription: description
    });
  };
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Co-Branded Partnership</h3>
      <p className="text-sm text-gray-500">
        Define co-branding partners and their contributions to this IP.
      </p>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Switch 
            checked={data.isCobranded}
            onCheckedChange={(checked) => updateData({ isCobranded: checked })}
            id="cobranded-toggle"
          />
          <Label htmlFor="cobranded-toggle">This is a Co-Branded IP</Label>
        </div>
        
        {data.isCobranded && (
          <>
            <div className="space-y-2">
              <Label>Co-Brand Partners <span className="text-sm text-gray-500">(Maximum 4 partners)</span></Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {data.cobrands.map((partner: string) => (
                  <Badge key={partner} variant="secondary" className="flex items-center gap-1">
                    {partner}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => removePartner(partner)}
                    />
                  </Badge>
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div>
                  <Select onValueChange={addPartner} disabled={data.cobrands.length >= 4}>
                    <SelectTrigger>
                      <SelectValue placeholder="Add co-brand partner" />
                    </SelectTrigger>
                    <SelectContent>
                      {partners
                        .filter(partner => !data.cobrands.includes(partner))
                        .map(partner => (
                          <SelectItem key={partner} value={partner}>
                            {partner}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex gap-2">
                  <Input 
                    placeholder="Or enter custom partner name" 
                    value={customPartner}
                    onChange={(e) => setCustomPartner(e.target.value)}
                    disabled={data.cobrands.length >= 4}
                  />
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={addCustomPartner}
                    disabled={data.cobrands.length >= 4 || !customPartner}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {data.cobrands.length} of 4 partner slots used
              </p>
            </div>
            
            <div className="space-y-2">
              <Label>Contribution Types</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {contributionTypes.map(type => (
                  <div key={type.id} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`type-${type.id}`}
                      checked={data.contributionTypes.includes(type.id)}
                      onCheckedChange={() => toggleContributionType(type.id)}
                    />
                    <label
                      htmlFor={`type-${type.id}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {type.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="contribution-desc">Contribution Description</Label>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={suggestDescription}
                  disabled={data.contributionTypes.length === 0 || data.cobrands.length === 0}
                >
                  <BotIcon className="mr-1 h-3 w-3" />
                  AI Suggest
                </Button>
              </div>
              <Textarea
                id="contribution-desc"
                placeholder="Describe how each partner contributes to this IP..."
                className="h-24"
                value={data.contributionDescription}
                onChange={(e) => updateData({ contributionDescription: e.target.value })}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Import the Bot icon as a proper React component with className support
const BotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-bot"
    {...props}
  >
    <path d="M12 8V4H8"/>
    <rect width="16" height="12" x="4" y="8" rx="2"/>
    <path d="M2 14h2"/>
    <path d="M20 14h2"/>
    <path d="M15 13v2"/>
    <path d="M9 13v2"/>
  </svg>
);

export default PartnershipSection;
