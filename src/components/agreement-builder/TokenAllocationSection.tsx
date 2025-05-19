
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2 } from "lucide-react";

interface TokenAllocationSectionProps {
  data: any;
  updateData: (data: any) => void;
  partners?: any[];
  primaryOwner?: string;
}

const TokenAllocationSection: React.FC<TokenAllocationSectionProps> = ({ 
  data, 
  updateData, 
  partners = [],
  primaryOwner = ""
}) => {
  const [customPartners, setCustomPartners] = useState(data.partners || []);
  const [remainingPercentage, setRemainingPercentage] = useState(
    100 - (data.partners || []).reduce((sum, partner) => sum + partner.percentage, 0)
  );

  const updatePartner = (index, field, value) => {
    const updatedPartners = [...customPartners];
    updatedPartners[index] = { ...updatedPartners[index], [field]: value };
    
    // Recalculate remaining percentage
    const totalAllocated = updatedPartners.reduce((sum, partner) => sum + partner.percentage, 0);
    setRemainingPercentage(100 - totalAllocated);
    
    setCustomPartners(updatedPartners);
    updateData({ partners: updatedPartners });
  };

  const addPartner = () => {
    if (customPartners.length < 4) {
      const newPartner = {
        id: `partner-${Date.now()}`,
        name: "",
        role: "",
        percentage: 0
      };
      
      setCustomPartners([...customPartners, newPartner]);
      updateData({ partners: [...customPartners, newPartner] });
    }
  };

  const removePartner = (index) => {
    const updatedPartners = customPartners.filter((_, i) => i !== index);
    
    // Recalculate remaining percentage
    const totalAllocated = updatedPartners.reduce((sum, partner) => sum + partner.percentage, 0);
    setRemainingPercentage(100 - totalAllocated);
    
    setCustomPartners(updatedPartners);
    updateData({ partners: updatedPartners });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Token Allocation</h3>
        <p className="text-sm text-muted-foreground">
          Define how tokens will be distributed among project partners
        </p>
      </div>

      <div className="space-y-4">
        {customPartners.map((partner, index) => (
          <Card key={partner.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <Label htmlFor={`partner-name-${index}`}>Partner Name</Label>
                  <Input
                    id={`partner-name-${index}`}
                    value={partner.name}
                    onChange={(e) => updatePartner(index, "name", e.target.value)}
                    placeholder="Partner name"
                    className="max-w-xs"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removePartner(index)}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor={`partner-role-${index}`}>Role</Label>
                  <Input
                    id={`partner-role-${index}`}
                    value={partner.role}
                    onChange={(e) => updatePartner(index, "role", e.target.value)}
                    placeholder="e.g., Developer, Designer"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <Label htmlFor={`partner-percentage-${index}`}>Percentage</Label>
                    <span className="text-sm font-medium">{partner.percentage}%</span>
                  </div>
                  <Slider
                    id={`partner-percentage-${index}`}
                    value={[partner.percentage]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={(value) => updatePartner(index, "percentage", value[0])}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-between">
        <Button 
          type="button"
          variant="outline"
          className="text-green-600 hover:bg-green-50"
          onClick={addPartner}
          disabled={customPartners.length >= 4}
        >
          Add Partner
        </Button>
        <div className="text-sm font-medium">
          Remaining: <span className={remainingPercentage < 0 ? "text-red-500" : ""}>{remainingPercentage}%</span>
        </div>
      </div>

      {remainingPercentage < 0 && (
        <div className="text-sm text-red-500">
          Total allocation exceeds 100%. Please adjust the percentages.
        </div>
      )}
    </div>
  );
};

export default TokenAllocationSection;
