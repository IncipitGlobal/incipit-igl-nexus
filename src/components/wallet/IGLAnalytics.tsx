import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Brain, 
  Lightbulb, 
  Target,
  DollarSign,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";

interface IGLAnalyticsProps {
  iglBalance: number;
  isOpen: boolean;
  onClose: () => void;
}

const IGLAnalytics: React.FC<IGLAnalyticsProps> = ({ iglBalance, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for analytics
  const priceHistory = [
    { date: '30 days ago', price: 0.048, volume: 12500 },
    { date: '25 days ago', price: 0.049, volume: 13200 },
    { date: '20 days ago', price: 0.047, volume: 11800 },
    { date: '15 days ago', price: 0.051, volume: 15600 },
    { date: '10 days ago', price: 0.049, volume: 14200 },
    { date: '5 days ago', price: 0.050, volume: 16800 },
    { date: 'Today', price: 0.050, volume: 18500 }
  ];

  const portfolioDistribution = [
    { name: 'IGL Tokens', value: iglBalance, color: 'hsl(var(--primary))' },
    { name: 'Staked IGL', value: Math.floor(iglBalance * 0.3), color: 'hsl(var(--secondary))' },
    { name: 'Rewards Pool', value: Math.floor(iglBalance * 0.1), color: 'hsl(var(--accent))' }
  ];

  const aiInsights = [
    {
      type: "opportunity",
      title: "Optimal Staking Opportunity",
      description: "Current staking APY is 12.5%. Consider staking 30% of your IGL for passive income.",
      confidence: 85,
      impact: "High"
    },
    {
      type: "warning",
      title: "Market Volatility Alert",
      description: "IGL showing increased volatility. Consider dollar-cost averaging for new purchases.",
      confidence: 78,
      impact: "Medium"
    },
    {
      type: "insight",
      title: "Portfolio Optimization",
      description: "Your IGL allocation is well-balanced. Maintain current distribution strategy.",
      confidence: 92,
      impact: "Low"
    }
  ];

  const marketMetrics = {
    marketCap: "$2.4M",
    volume24h: "$156K",
    holders: "12,847",
    circulating: "48M IGL",
    priceChange24h: 2.0,
    volumeChange24h: 15.4
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "opportunity": return <Target className="h-4 w-4 text-green-500" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case "insight": return <Lightbulb className="h-4 w-4 text-blue-500" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  const currentPrice = 0.050;
  const priceChange24h = 2.0;
  const portfolioValue = iglBalance * currentPrice;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-background rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">IGL Token Analytics</h2>
              <p className="text-muted-foreground">Comprehensive analysis and AI insights</p>
            </div>
          </div>
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid grid-cols-4 w-full max-w-md">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Current Holdings */}
              <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Your IGL Holdings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{iglBalance.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">IGL Tokens</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">${portfolioValue.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Portfolio Value</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">${currentPrice.toFixed(3)}</div>
                      <div className="text-sm text-muted-foreground">Current Price</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-2xl font-bold flex items-center justify-center gap-1 ${priceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {priceChange24h >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                        {priceChange24h >= 0 ? '+' : ''}{priceChange24h}%
                      </div>
                      <div className="text-sm text-muted-foreground">24h Change</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Market Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <BarChart3 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Market Cap</span>
                    </div>
                    <div className="text-xl font-bold">{marketMetrics.marketCap}</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="h-4 w-4 text-blue-500" />
                      <span className="text-sm font-medium">24h Volume</span>
                    </div>
                    <div className="text-xl font-bold">{marketMetrics.volume24h}</div>
                    <div className="text-xs text-green-500">+{marketMetrics.volumeChange24h}%</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-purple-500" />
                      <span className="text-sm font-medium">Holders</span>
                    </div>
                    <div className="text-xl font-bold">{marketMetrics.holders}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Price Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Price History (30 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={priceHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" fontSize={12} />
                        <YAxis domain={['dataMin - 0.002', 'dataMax + 0.002']} fontSize={12} />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                          formatter={(value: any) => [`$${value.toFixed(4)}`, 'Price']}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="price" 
                          stroke="hsl(var(--primary))" 
                          fill="hsl(var(--primary))"
                          fillOpacity={0.2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Price vs Volume</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={priceHistory}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="date" fontSize={12} />
                          <YAxis yAxisId="price" orientation="left" />
                          <YAxis yAxisId="volume" orientation="right" />
                          <Tooltip contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }} />
                          <Line yAxisId="price" type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={2} />
                          <Line yAxisId="volume" type="monotone" dataKey="volume" stroke="hsl(var(--secondary))" strokeWidth={2} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Volume Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={priceHistory}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                          <XAxis dataKey="date" fontSize={12} />
                          <YAxis />
                          <Tooltip contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }} />
                          <Bar dataKey="volume" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="ai-insights" className="space-y-6">
              <Card className="bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-200 dark:border-purple-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-500" />
                    AI-Powered Insights
                  </CardTitle>
                  <CardDescription>
                    Advanced machine learning analysis of your IGL portfolio
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {aiInsights.map((insight, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-start gap-3">
                        {getInsightIcon(insight.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{insight.title}</h4>
                            <Badge variant={insight.impact === 'High' ? 'destructive' : insight.impact === 'Medium' ? 'default' : 'secondary'}>
                              {insight.impact} Impact
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{insight.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Confidence:</span>
                            <div className="flex-1 bg-muted rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${insight.confidence}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium">{insight.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                    Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="font-medium">Stake 300 IGL tokens</div>
                      <div className="text-sm text-muted-foreground">Earn passive income with 12.5% APY</div>
                    </div>
                     <Button 
                       size="sm" 
                       className="ml-auto"
                       onClick={() => {
                         // Navigate to staking tab
                         window.dispatchEvent(new CustomEvent('navigate-to-staking'));
                         onClose();
                       }}
                     >
                       Stake Now
                     </Button>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <ArrowUpRight className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="font-medium">Set up DCA strategy</div>
                      <div className="text-sm text-muted-foreground">Buy $50 worth of IGL weekly</div>
                    </div>
                     <Button 
                       size="sm" 
                       variant="outline" 
                       className="ml-auto"
                       onClick={() => {
                         // Show DCA setup modal or navigate to trading
                         window.dispatchEvent(new CustomEvent('navigate-to-trading'));
                         onClose();
                       }}
                     >
                       Setup
                     </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="portfolio" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={portfolioDistribution}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {portfolioDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Asset Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {portfolioDistribution.map((asset, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: asset.color }}
                          />
                          <span className="font-medium">{asset.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{asset.value.toLocaleString()}</div>
                          <div className="text-sm text-muted-foreground">
                            ${(asset.value * currentPrice).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default IGLAnalytics;