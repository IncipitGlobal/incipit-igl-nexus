import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Coins, 
  BarChart3, 
  Lightbulb,
  RefreshCw,
  Zap,
  Shield,
  ArrowUpRight,
  Loader2
} from 'lucide-react';
import { useAIAssistant } from '@/hooks/useAIAssistant';
import { toast } from '@/hooks/use-toast';

interface WalletAIAssistantProps {
  iglBalance: number;
  brmTokens?: Array<{ symbol: string; balance: number; name: string }>;
  stakingData?: {
    totalStaked: number;
    rewards: number;
    apy: number;
  };
  farmingData?: {
    totalFarmed: number;
    pendingRewards: number;
  };
}

export const WalletAIAssistant: React.FC<WalletAIAssistantProps> = ({
  iglBalance,
  brmTokens = [],
  stakingData,
  farmingData
}) => {
  const { isLoading, lastResult, analyze } = useAIAssistant();
  const [activeTab, setActiveTab] = useState('staking');
  const [customQuestion, setCustomQuestion] = useState('');

  const getAnalysisData = () => ({
    iglBalance,
    brmTokens: brmTokens.map(t => ({ symbol: t.symbol, balance: t.balance, name: t.name })),
    staking: stakingData || { totalStaked: 0, rewards: 0, apy: 5.2 },
    farming: farmingData || { totalFarmed: 0, pendingRewards: 0 },
    portfolioValue: iglBalance + brmTokens.reduce((acc, t) => acc + t.balance * 0.25, 0),
  });

  const handleAnalysis = async (type: string) => {
    const data = getAnalysisData();
    
    let prompt = '';
    switch (type) {
      case 'staking':
        prompt = `Analyze my staking portfolio: ${JSON.stringify(data.staking)}. IGL Balance: ${data.iglBalance}. Provide specific recommendations for optimal staking strategies, risk assessment, and potential returns.`;
        break;
      case 'yield':
        prompt = `Analyze my yield farming opportunities with balance: ${data.iglBalance} IGL. Current farming data: ${JSON.stringify(data.farming)}. Suggest best yield strategies and risk-adjusted returns.`;
        break;
      case 'portfolio':
        prompt = `Provide comprehensive analytics for my portfolio: Total IGL: ${data.iglBalance}, BRM Tokens: ${JSON.stringify(data.brmTokens)}. Include diversification analysis, risk assessment, and growth projections.`;
        break;
      case 'missions':
        prompt = `Based on my portfolio value of ${data.portfolioValue} and activity patterns, suggest the best missions and tasks I should complete to maximize IGL token earnings. Consider staking, farming, and engagement activities.`;
        break;
      case 'custom':
        prompt = customQuestion;
        break;
    }

    const result = await analyze('token_optimization', { 
      question: prompt,
      context: data
    });

    if (result) {
      toast({
        title: 'AI Analysis Complete',
        description: 'Your personalized insights are ready.',
      });
    }
  };

  const quickInsights = [
    { 
      icon: TrendingUp, 
      label: 'Staking APY', 
      value: `${stakingData?.apy || 5.2}%`,
      trend: '+0.3%',
      color: 'text-green-500'
    },
    { 
      icon: Coins, 
      label: 'Pending Rewards', 
      value: `${farmingData?.pendingRewards || 0} IGL`,
      trend: 'Claimable',
      color: 'text-yellow-500'
    },
    { 
      icon: Shield, 
      label: 'Risk Score', 
      value: 'Low',
      trend: 'Safe',
      color: 'text-blue-500'
    },
    { 
      icon: Target, 
      label: 'Goal Progress', 
      value: '68%',
      trend: 'On track',
      color: 'text-purple-500'
    },
  ];

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg">AI Financial Advisor</span>
              <p className="text-sm text-muted-foreground font-normal">Powered by Lovable AI</p>
            </div>
          </CardTitle>
          <Badge variant="secondary" className="bg-gradient-to-r from-purple-500/10 to-blue-500/10">
            <Zap className="h-3 w-3 mr-1" />
            Smart Insights
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Quick Insights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickInsights.map((insight, index) => (
            <div key={index} className="bg-muted/50 rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2">
                <insight.icon className={`h-4 w-4 ${insight.color}`} />
                <span className="text-xs text-muted-foreground">{insight.label}</span>
              </div>
              <p className="font-semibold">{insight.value}</p>
              <Badge variant="outline" className="text-xs">
                {insight.trend}
              </Badge>
            </div>
          ))}
        </div>

        {/* Analysis Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-5 w-full">
            <TabsTrigger value="staking" className="text-xs">
              <TrendingUp className="h-3 w-3 mr-1" />
              Staking
            </TabsTrigger>
            <TabsTrigger value="yield" className="text-xs">
              <Coins className="h-3 w-3 mr-1" />
              Yield
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="text-xs">
              <BarChart3 className="h-3 w-3 mr-1" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="missions" className="text-xs">
              <Target className="h-3 w-3 mr-1" />
              Missions
            </TabsTrigger>
            <TabsTrigger value="custom" className="text-xs">
              <Lightbulb className="h-3 w-3 mr-1" />
              Ask AI
            </TabsTrigger>
          </TabsList>

          <div className="mt-4 min-h-[200px]">
            <TabsContent value="staking" className="space-y-3">
              <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-4">
                <h4 className="font-medium flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  Staking Optimization
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Get AI-powered recommendations to maximize your staking returns and minimize risks.
                </p>
              </div>
              <Button 
                onClick={() => handleAnalysis('staking')} 
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Analyze Staking Strategy
              </Button>
            </TabsContent>

            <TabsContent value="yield" className="space-y-3">
              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-lg p-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Coins className="h-4 w-4 text-yellow-500" />
                  Yield Farming Insights
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Discover the best yield farming opportunities with risk-adjusted return analysis.
                </p>
              </div>
              <Button 
                onClick={() => handleAnalysis('yield')} 
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Analyze Farming Opportunities
              </Button>
            </TabsContent>

            <TabsContent value="portfolio" className="space-y-3">
              <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg p-4">
                <h4 className="font-medium flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-blue-500" />
                  Portfolio Analytics
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Comprehensive analysis of your token portfolio with diversification recommendations.
                </p>
              </div>
              <Button 
                onClick={() => handleAnalysis('portfolio')} 
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Generate Portfolio Report
              </Button>
            </TabsContent>

            <TabsContent value="missions" className="space-y-3">
              <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg p-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Target className="h-4 w-4 text-purple-500" />
                  Mission Recommendations
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Get personalized mission suggestions to maximize your IGL earnings.
                </p>
              </div>
              <Button 
                onClick={() => handleAnalysis('missions')} 
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Get Mission Suggestions
              </Button>
            </TabsContent>

            <TabsContent value="custom" className="space-y-3">
              <Textarea
                placeholder="Ask anything about your wallet, staking strategies, yield optimization, or token management..."
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                rows={3}
              />
              <Button 
                onClick={() => handleAnalysis('custom')} 
                disabled={isLoading || !customQuestion.trim()}
                className="w-full"
              >
                {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Ask AI Advisor
              </Button>
            </TabsContent>
          </div>
        </Tabs>

        {/* AI Response */}
        {lastResult && (
          <div className="bg-muted/30 rounded-lg p-4 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-medium text-sm">AI Insights</span>
            </div>
            <div className="prose prose-sm max-w-none text-sm text-muted-foreground whitespace-pre-wrap">
              {lastResult}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
