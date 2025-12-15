import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Brain, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Activity,
  Sparkles,
  RefreshCw,
  Send,
  BarChart3,
  PieChart,
  LineChart,
  Target
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

interface AnalysisResult {
  type: string;
  content: string;
  timestamp: string;
}

export const AdminAIAnalytics: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [customQuery, setCustomQuery] = useState('');

  const analysisTypes = [
    {
      id: 'platform_performance',
      title: 'Platform Performance',
      description: 'Analyze overall platform metrics and health',
      icon: Activity,
      color: 'text-blue-500'
    },
    {
      id: 'user_trends',
      title: 'User Trends',
      description: 'Analyze user growth, engagement, and behavior patterns',
      icon: Users,
      color: 'text-green-500'
    },
    {
      id: 'monetization',
      title: 'Monetization Forecast',
      description: 'Predict revenue opportunities and optimization strategies',
      icon: DollarSign,
      color: 'text-yellow-500'
    },
    {
      id: 'ip_insights',
      title: 'IP Market Insights',
      description: 'Analyze IP registration trends and market opportunities',
      icon: TrendingUp,
      color: 'text-purple-500'
    },
    {
      id: 'growth_forecast',
      title: 'Growth Forecast',
      description: 'Predict platform growth and expansion opportunities',
      icon: Target,
      color: 'text-rose-500'
    }
  ];

  const runAnalysis = async (analysisType: string) => {
    setIsAnalyzing(true);
    setActiveAnalysis(analysisType);

    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: {
          type: 'admin_analytics',
          data: {
            analysisType,
            // Mock platform data for analysis
            platformData: {
              totalUsers: 15420,
              activeUsers: 8750,
              newUsersThisMonth: 1230,
              totalIpAssets: 45000,
              activeAgreements: 3200,
              monthlyTransactions: 12500000,
              stakingVolume: 8500000,
              platformRevenue: 2500000,
              usersByRole: {
                consumers: 8500,
                licensors: 2100,
                licensees: 1800,
                factories: 950,
                serviceProviders: 1200,
                professionals: 870
              },
              growthRate: 15.5,
              churnRate: 2.3
            }
          }
        }
      });

      if (error) throw error;

      const analysisResult: AnalysisResult = {
        type: analysisType,
        content: data?.result || 'Analysis completed successfully.',
        timestamp: new Date().toISOString()
      };

      setResults(prev => [analysisResult, ...prev]);
      toast({
        title: 'Analysis Complete',
        description: `${analysisTypes.find(a => a.id === analysisType)?.title} analysis completed.`
      });
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Failed to complete the analysis. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsAnalyzing(false);
      setActiveAnalysis(null);
    }
  };

  const runCustomQuery = async () => {
    if (!customQuery.trim()) return;

    setIsAnalyzing(true);
    setActiveAnalysis('custom');

    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: {
          type: 'admin_analytics',
          data: {
            analysisType: 'custom',
            customQuery,
            platformData: {
              totalUsers: 15420,
              activeUsers: 8750,
              totalIpAssets: 45000,
              activeAgreements: 3200,
              monthlyTransactions: 12500000
            }
          }
        }
      });

      if (error) throw error;

      const analysisResult: AnalysisResult = {
        type: 'custom',
        content: data?.result || 'Custom analysis completed.',
        timestamp: new Date().toISOString()
      };

      setResults(prev => [analysisResult, ...prev]);
      setCustomQuery('');
      toast({
        title: 'Custom Analysis Complete',
        description: 'Your custom query has been analyzed.'
      });
    } catch (error) {
      console.error('Custom analysis error:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Failed to process your custom query.',
        variant: 'destructive'
      });
    } finally {
      setIsAnalyzing(false);
      setActiveAnalysis(null);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeLabel = (type: string) => {
    return analysisTypes.find(a => a.id === type)?.title || 'Custom Query';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-igl-purple to-igl-blue rounded-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Analytics</h2>
            <p className="text-muted-foreground">AI-powered platform insights and forecasting</p>
          </div>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="w-3 h-3" />
          Powered by Lovable AI
        </Badge>
      </div>

      <Tabs defaultValue="analysis" className="space-y-6">
        <TabsList>
          <TabsTrigger value="analysis" className="gap-2">
            <BarChart3 className="w-4 h-4" />
            Quick Analysis
          </TabsTrigger>
          <TabsTrigger value="custom" className="gap-2">
            <Brain className="w-4 h-4" />
            Custom Query
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <LineChart className="w-4 h-4" />
            Analysis History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analysisTypes.map((analysis) => {
              const Icon = analysis.icon;
              const isRunning = isAnalyzing && activeAnalysis === analysis.id;
              
              return (
                <Card 
                  key={analysis.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <Icon className={`w-8 h-8 ${analysis.color}`} />
                      <Button
                        size="sm"
                        onClick={() => runAnalysis(analysis.id)}
                        disabled={isAnalyzing}
                        className="gap-1"
                      >
                        {isRunning ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <Sparkles className="w-4 h-4" />
                        )}
                        {isRunning ? 'Analyzing...' : 'Run'}
                      </Button>
                    </div>
                    <CardTitle className="text-lg">{analysis.title}</CardTitle>
                    <CardDescription>{analysis.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

          {/* Quick Stats Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Platform Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold text-blue-600">15,420</p>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold text-green-600">45K</p>
                  <p className="text-sm text-muted-foreground">IP Assets</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold text-purple-600">$12.5M</p>
                  <p className="text-sm text-muted-foreground">Monthly Volume</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <p className="text-3xl font-bold text-orange-600">+15.5%</p>
                  <p className="text-sm text-muted-foreground">Growth Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="custom" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Ask AI Anything
              </CardTitle>
              <CardDescription>
                Ask questions about platform performance, user behavior, monetization strategies, or growth opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="e.g., What are the top 3 opportunities to increase platform revenue in the next quarter?"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                className="min-h-[120px]"
              />
              <div className="flex justify-between items-center">
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setCustomQuery('What user segments have the highest engagement?')}>
                    User Engagement
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setCustomQuery('How can we reduce churn rate?')}>
                    Churn Analysis
                  </Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => setCustomQuery('What are the most profitable IP categories?')}>
                    Revenue Analysis
                  </Badge>
                </div>
                <Button
                  onClick={runCustomQuery}
                  disabled={isAnalyzing || !customQuery.trim()}
                  className="gap-2"
                >
                  {isAnalyzing && activeAnalysis === 'custom' ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Analyze
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analysis History</CardTitle>
              <CardDescription>
                View your previous AI analysis results
              </CardDescription>
            </CardHeader>
            <CardContent>
              {results.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No analysis results yet</p>
                  <p className="text-sm">Run an analysis to see results here</p>
                </div>
              ) : (
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-4">
                    {results.map((result, index) => (
                      <Card key={index} className="bg-muted/30">
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary">{getTypeLabel(result.type)}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {formatTimestamp(result.timestamp)}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="prose prose-sm max-w-none">
                            <p className="text-sm whitespace-pre-wrap">{result.content}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminAIAnalytics;
