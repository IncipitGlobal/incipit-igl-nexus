import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Percent } from "lucide-react";

interface PortfolioAnalyticsProps {
  iglBalance: number;
  brmTokens: Array<{
    id: string;
    name: string;
    symbol: string;
    balance: number;
  }>;
}

const PortfolioAnalytics: React.FC<PortfolioAnalyticsProps> = ({ iglBalance, brmTokens }) => {
  // Portfolio distribution data
  const iglValue = iglBalance * 0.05;
  const brmValue = brmTokens.reduce((sum, token) => sum + (token.balance * 0.25), 0);
  
  const distributionData = [
    { name: 'IGL Token', value: iglValue, color: '#10b981' },
    { name: 'BRM Tokens', value: brmValue, color: '#f59e0b' },
  ];

  // Performance data (mock)
  const performanceData = [
    { month: 'Jan', portfolio: 2400, igl: 1398, brm: 1002 },
    { month: 'Feb', portfolio: 2800, igl: 1598, brm: 1202 },
    { month: 'Mar', portfolio: 3200, igl: 1800, brm: 1400 },
    { month: 'Apr', portfolio: 3600, igl: 2000, brm: 1600 },
    { month: 'May', portfolio: 4200, igl: 2400, brm: 1800 },
    { month: 'Jun', portfolio: 4800, igl: 2700, brm: 2100 },
  ];

  // Growth metrics
  const totalValue = iglValue + brmValue;
  const monthlyGrowth = 12.5;
  const yearlyReturn = 48.3;

  // Token breakdown
  const tokenBreakdown = [
    { token: 'IGL', balance: iglBalance, value: iglValue, percentage: (iglValue / totalValue * 100).toFixed(1) },
    ...brmTokens.map(token => ({
      token: token.symbol,
      balance: token.balance,
      value: token.balance * 0.25,
      percentage: ((token.balance * 0.25) / totalValue * 100).toFixed(1)
    }))
  ];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Portfolio Value</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">${totalValue.toFixed(2)}</div>
                <div className="text-sm text-emerald-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +{monthlyGrowth}% this month
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Monthly Growth</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">+{monthlyGrowth}%</div>
                <div className="text-sm text-muted-foreground mt-1">
                  ${((totalValue * monthlyGrowth) / 100).toFixed(2)} gained
                </div>
              </div>
              <Percent className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Yearly Return</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">+{yearlyReturn}%</div>
                <div className="text-sm text-emerald-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Outstanding performance
                </div>
              </div>
              <TrendingUp className="h-8 w-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="distribution" className="space-y-4">
        <TabsList>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
        </TabsList>

        <TabsContent value="distribution">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Distribution</CardTitle>
              <CardDescription>Asset allocation by value</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Portfolio Performance</CardTitle>
              <CardDescription>6-month value trend</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="portfolio" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
                    <Area type="monotone" dataKey="igl" stackId="2" stroke="#10b981" fill="#10b981" />
                    <Area type="monotone" dataKey="brm" stackId="2" stroke="#f59e0b" fill="#f59e0b" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="breakdown">
          <Card>
            <CardHeader>
              <CardTitle>Token Breakdown</CardTitle>
              <CardDescription>Detailed view of all assets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tokenBreakdown}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="token" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-6 space-y-2">
                {tokenBreakdown.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="font-medium">{item.token}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.balance.toLocaleString()} tokens
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${item.value.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">{item.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PortfolioAnalytics;
