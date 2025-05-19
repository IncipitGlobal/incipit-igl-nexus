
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { CreditCard, Wallet, CoinIcon } from "lucide-react";

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTopUp: (amount: number) => void;
}

const TopUpModal: React.FC<TopUpModalProps> = ({ isOpen, onClose, onTopUp }) => {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const predefinedAmounts = [100, 500, 1000, 5000];
  
  const handleSubmit = () => {
    if (parseFloat(amount) > 0) {
      setIsProcessing(true);
      
      // Simulate payment processing
      setTimeout(() => {
        onTopUp(parseFloat(amount));
        setIsProcessing(false);
        setAmount("");
      }, 1500);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Top Up Your Wallet</DialogTitle>
          <DialogDescription>
            Add IGL tokens to your wallet using your preferred payment method.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs value={paymentMethod} onValueChange={setPaymentMethod} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="card" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              <span>Card</span>
            </TabsTrigger>
            <TabsTrigger value="crypto" className="flex items-center gap-2">
              <CoinIcon className="h-4 w-4" />
              <span>Crypto</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="card" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {predefinedAmounts.map((presetAmount) => (
                <Button
                  key={presetAmount}
                  type="button"
                  variant={amount === presetAmount.toString() ? "default" : "outline"}
                  onClick={() => setAmount(presetAmount.toString())}
                >
                  {presetAmount} IGL
                </Button>
              ))}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="custom-amount">Custom amount</Label>
              <Input
                id="custom-amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="1"
              />
            </div>
            
            <div className="pt-2 space-y-2">
              <Label>Payment details</Label>
              <div className="space-y-2">
                <Input placeholder="Card number" disabled={isProcessing} />
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="MM/YY" disabled={isProcessing} />
                  <Input placeholder="CVC" disabled={isProcessing} />
                </div>
                <Input placeholder="Cardholder name" disabled={isProcessing} />
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="crypto" className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="crypto-amount">Amount (IGL)</Label>
              <Input
                id="crypto-amount"
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
                step="1"
              />
            </div>
            
            <Card className="p-4">
              <div className="space-y-2">
                <div className="text-sm font-medium">Send to this wallet address:</div>
                <div className="p-2 bg-muted rounded text-xs break-all font-mono">
                  0x8f7d9Ae27975a712d34c77f8AD5A33A6bDcD1E60
                </div>
                <p className="text-xs text-muted-foreground">
                  Tokens will be credited after 2 blockchain confirmations
                </p>
              </div>
            </Card>
            
            <div className="flex items-start gap-2">
              <Wallet className="h-5 w-5 mt-0.5 text-amber-500" />
              <p className="text-sm text-muted-foreground">
                We accept ETH, BTC, USDT, USDC, and other major cryptocurrencies.
                Exchange rates are calculated at the time of transaction.
              </p>
            </div>
          </TabsContent>
        </Tabs>
        
        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="sm:w-auto w-full">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="sm:w-auto w-full"
            disabled={!amount || parseFloat(amount) <= 0 || isProcessing}
          >
            {isProcessing ? "Processing..." : `Top Up ${amount ? amount + ' IGL' : ''}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TopUpModal;
