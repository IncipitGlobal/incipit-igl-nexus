
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpCircle, ArrowDownCircle, BarChart3, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import IGLAnalytics from "./IGLAnalytics";

interface WalletBalanceProps {
  iglBalance: number;
  brmTokens: Array<{
    id: string;
    name: string;
    symbol: string;
    balance: number;
    icon: string;
    priceHistory?: Array<{ date: string; value: number }>;
  }>;
  onTopUp: () => void;
}

const WalletBalance: React.FC<WalletBalanceProps> = ({ iglBalance, brmTokens, onTopUp }) => {
  const [showAnalytics, setShowAnalytics] = useState(false);
  // Mock IGL price history data
  const iglPriceHistory = [
    { date: '1 week ago', value: 0.045 },
    { date: '6 days ago', value: 0.047 },
    { date: '5 days ago', value: 0.046 },
    { date: '4 days ago', value: 0.048 },
    { date: '3 days ago', value: 0.049 },
    { date: '2 days ago', value: 0.051 },
    { date: 'Yesterday', value: 0.050 },
    { date: 'Today', value: 0.050 }
  ];

  const totalBrmValue = brmTokens.reduce((total, token) => total + (token.balance * 0.25), 0);
  const totalPortfolioValue = (iglBalance * 0.05) + totalBrmValue;

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <Card className="bg-gradient-to-br from-primary/10 via-background to-background border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Portfolio Overview
          </CardTitle>
          <CardDescription>Total value of your digital assets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">${totalPortfolioValue.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">Total Value</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{iglBalance.toLocaleString()} IGL</div>
              <div className="text-sm text-muted-foreground">${(iglBalance * 0.05).toFixed(2)} USD</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-amber-600">{brmTokens.length} BRM</div>
              <div className="text-sm text-muted-foreground">${totalBrmValue.toFixed(2)} USD</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* IGL Token Section */}
        <Card className="bg-gradient-to-br from-emerald-50 via-background to-background border-emerald-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center space-x-2">
              <span className="text-2xl">💰</span>
              <span>IGL Token</span>
            </CardTitle>
            <CardDescription>Platform native token</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="text-3xl font-bold">{iglBalance.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">~${(iglBalance * 0.05).toFixed(2)} USD</div>
              <div className="text-xs text-emerald-600 mt-1">+2.0% (24h)</div>
            </div>

            {/* IGL Price Chart */}
            <div className="h-32 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={iglPriceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis hide />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                    formatter={(value) => [`$${value}`, 'Price']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4, fill: 'hsl(var(--primary))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-col xs:flex-row gap-2">
              <Button onClick={onTopUp} className="flex-1">
                <ArrowUpCircle className="h-4 w-4 mr-2" />
                Top Up
              </Button>
              <Button onClick={() => setShowAnalytics(true)} variant="outline" className="flex-1">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* BRM Tokens Section */}
        <Card className="bg-gradient-to-br from-amber-50 via-background to-background border-amber-200">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>BRM Tokens</span>
              <span className="text-sm font-normal text-muted-foreground">{brmTokens.length} tokens</span>
            </CardTitle>
            <CardDescription>Brand Rights Management tokens</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {brmTokens.map(token => {
                const tokenValue = token.balance * 0.25;
                const mockPriceChange = Math.random() > 0.5 ? '+' : '';
                const priceChangePercent = (Math.random() * 10 - 5).toFixed(1);
                
                return (
                  <Card key={token.id} className="bg-card/50 border-amber-100">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{token.icon}</div>
                          <div>
                            <div className="font-medium">{token.name}</div>
                            <div className="text-xs text-muted-foreground">{token.symbol}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{token.balance.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">${tokenValue.toFixed(2)} USD</div>
                          <div className={`text-xs ${parseFloat(priceChangePercent) >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                            {mockPriceChange}{priceChangePercent}% (24h)
                          </div>
                        </div>
                      </div>
                      
                      {/* Mini chart for each BRM token */}
                      <div className="h-16 mt-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={token.priceHistory || iglPriceHistory.map(item => ({ ...item, value: 0.25 + Math.random() * 0.1 }))}>
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke="hsl(var(--primary))" 
                              strokeWidth={1.5}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <IGLAnalytics 
        iglBalance={iglBalance}
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
      />
    </div>
  );
};

export default WalletBalance;
