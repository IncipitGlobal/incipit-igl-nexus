
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";

interface IPClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (ipType: string) => void;
  currentBalance: number;
}

export const IPClaimModal: React.FC<IPClaimModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  currentBalance
}) => {
  const [ipName, setIpName] = useState("");
  const [ipType, setIpType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = () => {
    if (!ipName || !ipType) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onConfirm(ipType);
      setIsSubmitting(false);
      resetForm();
    }, 1000);
  };
  
  const resetForm = () => {
    setIpName("");
    setIpType("");
  };
  
  const handleCancel = () => {
    resetForm();
    onClose();
  };
  
  const insufficientFunds = currentBalance < 50;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Claim New IP</DialogTitle>
          <DialogDescription>
            Claiming this IP costs 50 IGL. This amount will be deducted from your account balance upon confirmation.
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="ipName">IP Name</Label>
            <Input
              id="ipName"
              placeholder="Enter IP name"
              value={ipName}
              onChange={(e) => setIpName(e.target.value)}
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="ipType">IP Type</Label>
            <Select value={ipType} onValueChange={setIpType}>
              <SelectTrigger>
                <SelectValue placeholder="Select IP type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Business IP">Business IP</SelectItem>
                <SelectItem value="Creative Asset IP">Creative Asset IP</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center">
              <span className="text-sm font-medium mr-2">Cost:</span>
              <span className="text-sm font-bold text-[#3bbdf4]">50 IGL</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm font-medium mr-2">Your Balance:</span>
              <span className={`text-sm font-bold ${insufficientFunds ? 'text-red-500' : 'text-green-600'}`}>
                {currentBalance} IGL
              </span>
            </div>
          </div>
          
          {insufficientFunds && (
            <div className="bg-red-50 text-red-800 p-3 rounded-md flex items-start mt-2">
              <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
              <span className="text-sm">
                Insufficient funds. Please top up your wallet to claim this IP.
              </span>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!ipName || !ipType || insufficientFunds || isSubmitting}
            className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
          >
            {isSubmitting ? "Processing..." : "Continue"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
