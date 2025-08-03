
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRightLeft, ExternalLink } from "lucide-react";

interface TokenExchangeProps {
  iglBalance: number;
  brmTokens: Array<{
    id: string;
    name: string;
    symbol: string;
    balance: number;
    icon: string;
  }>;
  onExchange: (data: any) => void;
}

const TokenExchange: React.FC<TokenExchangeProps> = ({ iglBalance, brmTokens, onExchange }) => {
  const [fromToken, setFromToken] = useState("");
  const [toToken, setToToken] = useState("");
  const [amount, setAmount] = useState("");
  const [estimatedAmount, setEstimatedAmount] = useState("0");
  const [exchangeRate, setExchangeRate] = useState(0);
  
  // Predefined rates (in a real app, these would come from an API)
  const rates: Record<string, Record<string, number>> = {
    "IGL": { 
      "GDR": 0.2, // 1 IGL = 0.2 GDR
      "SPX": 0.25,
      "BTG": 0.5
    },
    "GDR": { "IGL": 5 }, // 1 GDR = 5 IGL
    "SPX": { "IGL": 4 },
    "BTG": { "IGL": 2 }
  };
  
  useEffect(() => {
    if (fromToken && toToken) {
      const rate = rates[fromToken]?.[toToken] || 0;
      setExchangeRate(rate);
      
      if (amount && rate) {
        const estimated = parseFloat(amount) * rate;
        setEstimatedAmount(estimated.toFixed(2));
      } else {
        setEstimatedAmount("0");
      }
    }
  }, [fromToken, toToken, amount]);
  
  const handleFromTokenChange = (value: string) => {
    setFromToken(value);
    // Reset to token if same as from token
    if (value === toToken) setToToken("");
  };
  
  const handleToTokenChange = (value: string) => {
    setToToken(value);
    // Reset from token if same as to token
    if (value === fromToken) setFromToken("");
  };
  
  const handleExchange = () => {
    if (!fromToken || !toToken || !amount || parseFloat(amount) <= 0) return;
    
    onExchange({
      fromToken,
      toToken,
      fromAmount: parseFloat(amount),
      toAmount: parseFloat(estimatedAmount),
      exchangeRate
    });
    
    // Reset form
    setAmount("");
  };
  
  const getMaxAmount = () => {
    if (fromToken === "IGL") {
      return iglBalance;
    } else {
      const token = brmTokens.find(t => t.symbol === fromToken);
      return token ? token.balance : 0;
    }
  };
  
  // Available tokens for the dropdowns
  const tokens = [
    { value: "IGL", label: "IGL Token", icon: "💰" },
    ...brmTokens.map(token => ({
      value: token.symbol,
      label: token.name,
      icon: token.icon
    }))
  ];
  
  // Filter available "to" tokens based on "from" token selection
  const availableToTokens = tokens.filter(token => token.value !== fromToken);
  
  // Filter available "from" tokens based on "to" token selection
  const availableFromTokens = tokens.filter(token => token.value !== toToken);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Exchange Tokens</CardTitle>
        <CardDescription>Convert between IGL and BRM tokens</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>From</Label>
              <Select value={fromToken} onValueChange={handleFromTokenChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  {availableFromTokens.map(token => (
                    <SelectItem key={token.value} value={token.value}>
                      <div className="flex items-center">
                        <span className="mr-2">{token.icon}</span>
                        <span>{token.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>To</Label>
              <Select value={toToken} onValueChange={handleToTokenChange} disabled={!fromToken}>
                <SelectTrigger>
                  <SelectValue placeholder="Select token" />
                </SelectTrigger>
                <SelectContent>
                  {availableToTokens.map(token => (
                    <SelectItem key={token.value} value={token.value} disabled={!rates[fromToken]?.[token.value]}>
                      <div className="flex items-center">
                        <span className="mr-2">{token.icon}</span>
                        <span>{token.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {fromToken && toToken && (
            <div className="bg-muted p-2 rounded flex justify-center items-center text-sm">
              Exchange Rate: 1 {fromToken} = {exchangeRate} {toToken}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="amount">Amount to exchange</Label>
                {fromToken && (
                  <span className="text-sm text-muted-foreground">
                    Balance: {getMaxAmount().toLocaleString()} {fromToken}
                  </span>
                )}
              </div>
              <div className="flex space-x-2">
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  max={fromToken ? getMaxAmount().toString() : undefined}
                  step="1"
                  disabled={!fromToken || !toToken}
                />
                {fromToken && (
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setAmount(getMaxAmount().toString())}
                    size="sm"
                    className="whitespace-nowrap"
                  >
                    Max
                  </Button>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Estimated to receive</Label>
              <div className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                {estimatedAmount} {toToken}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className="space-y-4">
          <Button 
            onClick={handleExchange} 
            className="w-full"
            disabled={
              !fromToken || 
              !toToken || 
              !amount || 
              parseFloat(amount) <= 0 || 
              parseFloat(amount) > getMaxAmount()
            }
          >
            <ArrowRightLeft className="mr-2 h-4 w-4" />
            Exchange Tokens
          </Button>
          
          {amount && parseFloat(amount) > getMaxAmount() && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive font-medium">
                Insufficient Balance
              </p>
              <p className="text-xs text-destructive/80 mt-1">
                You only have {getMaxAmount().toLocaleString()} {fromToken} available. Please reduce the amount or select a different token.
              </p>
            </div>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default TokenExchange;
