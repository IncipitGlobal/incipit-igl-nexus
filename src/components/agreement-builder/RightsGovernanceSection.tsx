
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Trash } from "lucide-react";

interface RightsGovernanceSectionProps {
  data: any;
  updateData: (data: any) => void;
}

const RightsGovernanceSection: React.FC<RightsGovernanceSectionProps> = ({ data, updateData }) => {
  const managers = ["Primary Owner", "Joint Owners", "Designated Administrator", "DAO"];
  
  const addVotingRight = () => {
    const newVotingRights = [...data.votingRights, { entity: "", votingPower: "1" }];
    updateData({ votingRights: newVotingRights });
  };
  
  const removeVotingRight = (index: number) => {
    const newVotingRights = [...data.votingRights];
    newVotingRights.splice(index, 1);
    updateData({ votingRights: newVotingRights });
  };
  
  const updateVotingRight = (index: number, field: string, value: string) => {
    const newVotingRights = [...data.votingRights];
    newVotingRights[index] = { ...newVotingRights[index], [field]: value };
    updateData({ votingRights: newVotingRights });
  };
  
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Rights, Governance & Licensing</h3>
      <p className="text-sm text-gray-500">
        Define how the tokenized IP will be managed, licensed, and governed.
      </p>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Who manages token rights?</Label>
          <Select 
            value={data.tokenRightsManager}
            onValueChange={(value) => updateData({ tokenRightsManager: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select rights manager" />
            </SelectTrigger>
            <SelectContent>
              {managers.map(manager => (
                <SelectItem key={manager} value={manager.toLowerCase().replace(/\s+/g, '_')}>
                  {manager}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label>Licensing Rights Control</Label>
          <RadioGroup 
            value={data.licensingRightsControl}
            onValueChange={(value) => updateData({ licensingRightsControl: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="any" id="any-brand" />
              <Label htmlFor="any-brand">Any brand can license</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="joint" id="joint-approval" />
              <Label htmlFor="joint-approval">Joint approval only</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="primary" id="primary-only" />
              <Label htmlFor="primary-only">Primary owner only</Label>
            </div>
          </RadioGroup>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="branding-rules">Branding Use Rules</Label>
          <Textarea
            id="branding-rules"
            placeholder="Define visual/logo usage rules per partner..."
            value={data.brandingUseRules}
            onChange={(e) => updateData({ brandingUseRules: e.target.value })}
            className="min-h-[100px]"
          />
          <p className="text-xs text-gray-500">
            Clarify how each partner's branding assets can be used in relation to this IP.
          </p>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label>Voting Rights</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addVotingRight}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Voting Entity
            </Button>
          </div>
          
          {data.votingRights.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Entity</TableHead>
                  <TableHead>Voting Power</TableHead>
                  <TableHead className="w-[80px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.votingRights.map((right: any, index: number) => (
                  <TableRow key={`vote-${index}`}>
                    <TableCell>
                      <Input
                        value={right.entity}
                        onChange={(e) => updateVotingRight(index, 'entity', e.target.value)}
                        placeholder="Entity name"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={right.votingPower}
                        onChange={(e) => updateVotingRight(index, 'votingPower', e.target.value)}
                        className="w-20"
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeVotingRight(index)}
                      >
                        <Trash className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center p-4 border border-dashed rounded-md">
              <p className="text-sm text-gray-500">No voting rights defined yet</p>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Switch 
              checked={data.canBeSublicensed}
              onCheckedChange={(checked) => updateData({ canBeSublicensed: checked })}
              id="sublicense-toggle"
            />
            <Label htmlFor="sublicense-toggle">This tokenized IP can be sublicensed</Label>
          </div>
          
          {data.canBeSublicensed && (
            <div className="pl-6 mt-2">
              <Label htmlFor="sublicensing-rules">Sublicensing Rules</Label>
              <Input 
                id="sublicensing-rules" 
                placeholder="Define rules for sublicensing"
                value={data.sublicensingRules}
                onChange={(e) => updateData({ sublicensingRules: e.target.value })}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RightsGovernanceSection;
