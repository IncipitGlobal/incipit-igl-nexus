import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRightLeft, Coins, Heart } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface TokenTransferProps {
  iglBalance: number;
  brmTokens: Array<{
    id: string;
    name: string;
    symbol: string;
    balance: number;
    icon: string;
  }>;
  onTransfer: (data: any) => void;
}

const TokenTransfer: React.FC<TokenTransferProps> = ({ iglBalance, brmTokens, onTransfer }) => {
  const [transferType, setTransferType] = useState("send");
  const [selectedToken, setSelectedToken] = useState("IGL");
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !recipient) return;

    onTransfer({
      type: transferType,
      token: selectedToken,
      amount: parseFloat(amount),
      recipient,
      note,
    });

    // Reset form
    setAmount("");
    setRecipient("");
    setNote("");
  };

  const getMaxBalance = () => {
    if (selectedToken === "IGL") {
      return iglBalance;
    }
    const token = brmTokens.find(t => t.symbol === selectedToken);
    return token ? token.balance : 0;
  };

  const availableTokens = [
    { symbol: "IGL", name: "Incipit Global", balance: iglBalance, icon: "💰" },
    ...brmTokens
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transfer Tokens</CardTitle>
        <CardDescription>Send or donate your tokens to other users</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="send" onValueChange={setTransferType} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="send" className="flex items-center gap-2">
              <ArrowRightLeft className="h-4 w-4" />
              <span>Send</span>
            </TabsTrigger>
            <TabsTrigger value="donate" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span>Donate</span>
            </TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="token">Token</Label>
              <Select value={selectedToken} onValueChange={setSelectedToken}>
                <SelectTrigger id="token">
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  {availableTokens.map((token) => (
                    <SelectItem key={token.symbol} value={token.symbol}>
                      <div className="flex items-center">
                        <span className="mr-2">{token.icon}</span>
                        <span>{token.symbol} - {token.balance.toLocaleString()} available</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="amount">Amount</Label>
                <span className="text-sm text-muted-foreground">
                  Balance: {getMaxBalance().toLocaleString()} {selectedToken}
                </span>
              </div>
              <div className="flex space-x-2">
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  max={getMaxBalance().toString()}
                  step="1"
                  required
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setAmount(getMaxBalance().toString())}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  Max
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="recipient">Recipient {transferType === "donate" ? "Organization" : "Address"}</Label>
              <Input
                id="recipient"
                placeholder={transferType === "donate" ? "Organization name" : "Wallet address or username"}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Note (optional)</Label>
              <Input
                id="note"
                placeholder="Add a note to this transaction"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            {transferType === "donate" && (
              <div className="space-y-2 pt-2">
                <Label>Donation Purpose</Label>
                <RadioGroup defaultValue="general" className="flex flex-col space-y-1">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="general" id="general" />
                    <Label htmlFor="general">General Support</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="project" id="project" />
                    <Label htmlFor="project">Specific Project</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="campaign" id="campaign" />
                    <Label htmlFor="campaign">Fundraising Campaign</Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full"
              disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > getMaxBalance() || !recipient}
            >
              {transferType === "send" ? "Send Tokens" : "Donate Tokens"}
            </Button>
            
            {parseFloat(amount) > getMaxBalance() && (
              <div className="mt-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive font-medium">
                  Insufficient Balance
                </p>
                <p className="text-xs text-destructive/80 mt-1">
                  You only have {getMaxBalance().toLocaleString()} {selectedToken} available. Please reduce the amount or top up your wallet.
                </p>
              </div>
            )}
          </form>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TokenTransfer;
