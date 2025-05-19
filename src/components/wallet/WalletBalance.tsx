
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpCircle, ArrowDownCircle, BarChart3 } from "lucide-react";

interface WalletBalanceProps {
  iglBalance: number;
  brmTokens: Array<{
    id: string;
    name: string;
    symbol: string;
    balance: number;
    icon: string;
  }>;
  onTopUp: () => void;
}

const WalletBalance: React.FC<WalletBalanceProps> = ({ iglBalance, brmTokens, onTopUp }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl flex items-center space-x-2">
            <span className="text-2xl">💰</span>
            <span>IGL Token</span>
          </CardTitle>
          <CardDescription>Platform native token</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mt-2 mb-4">
            <div className="text-3xl font-bold">{iglBalance.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">~${(iglBalance * 0.05).toFixed(2)} USD</div>
          </div>

          <div className="flex flex-col xs:flex-row gap-2">
            <Button onClick={onTopUp} className="flex-1">
              <ArrowUpCircle className="h-4 w-4 mr-2" />
              Top Up
            </Button>
            <Button variant="outline" className="flex-1">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">BRM Tokens</h3>
          <span className="text-sm text-muted-foreground">{brmTokens.length} tokens</span>
        </div>
        
        <div className="space-y-3">
          {brmTokens.map(token => (
            <Card key={token.id} className="bg-gradient-to-br from-amber-50 to-white border-amber-100">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{token.icon}</div>
                    <div>
                      <div className="font-medium">{token.name}</div>
                      <div className="text-xs text-muted-foreground">{token.symbol}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{token.balance.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">~${(token.balance * 0.25).toFixed(2)} USD</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletBalance;
