import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Activity,
  BarChart3,
  Globe,
  MessageSquare,
  Target
} from 'lucide-react';

interface IPComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  ipData: any;
}

export const IPComparisonModal: React.FC<IPComparisonModalProps> = ({
  isOpen,
  onClose,
  ipData
}) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Sample analytics data based on the uploaded image
  const analyticsData = {
    ipPosition: {
      value: 350,
      percentile: "75%",
      trend: "up",
      description: "Based on engagement, sales, and overall traction"
    },
    fanCount: {
      value: 2150,
      percentile: "15%",
      trend: "up",
      description: "Steady growth over the last 6 months"
    },
    sales: {
      value: 145750,
      percentile: "10%",
      trend: "up",
      description: "25% increase compared to previous year"
    },
    publicOpinion: {
      sentiment: "positive",
      score: 8.6,
      summary: "This IP has received overwhelmingly positive reception in the jewelry and accessories market. Industry reviews highlight the exceptional craftsmanship and design innovation. Consumer feedback emphasizes the unique aesthetic and quality materials used in production.",
      lastUpdated: "2 months ago"
    }
  };

  const marketData = [
    { market: "North America", share: 45, revenue: "$65,687" },
    { market: "Europe", share: 35, revenue: "$51,012" },
    { market: "Asia Pacific", share: 15, revenue: "$21,862" },
    { market: "Other", share: 5, revenue: "$7,189" }
  ];

  const socialData = [
    { platform: "Instagram", mentions: 1250, sentiment: "positive", engagement: "8.2%" },
    { platform: "Twitter", mentions: 856, sentiment: "positive", engagement: "6.4%" },
    { platform: "TikTok", mentions: 634, sentiment: "positive", engagement: "12.1%" },
    { platform: "YouTube", mentions: 289, sentiment: "neutral", engagement: "15.3%" }
  ];

  const newsData = [
    {
      title: "Luxury Jewelry Market Sees Innovation in Sustainable Designs",
      source: "Fashion Weekly",
      date: "2024-11-15",
      sentiment: "positive",
      relevance: "high"
    },
    {
      title: "Ethical Diamond Sourcing Becomes Industry Standard",
      source: "Business Today",
      date: "2024-11-10",
      sentiment: "positive",
      relevance: "medium"
    },
    {
      title: "Wedding Industry Trends: Minimalist Designs on the Rise",
      source: "Bridal Magazine",
      date: "2024-11-05",
      sentiment: "positive",
      relevance: "high"
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            IP Intelligence & Analytics
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Key Metrics Overview - Based on uploaded image */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">IP Position in Íncipit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">{analyticsData.ipPosition.value}</div>
                <Badge className="bg-green-50 text-green-700 border-green-200">
                  Exceeds {analyticsData.ipPosition.percentile}
                </Badge>
                <p className="text-sm text-gray-600 mt-2">{analyticsData.ipPosition.description}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Number of Fans</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">{analyticsData.fanCount.value.toLocaleString()}</div>
                <Badge className="bg-green-50 text-green-700 border-green-200">
                  Top {analyticsData.fanCount.percentile}
                </Badge>
                <p className="text-sm text-gray-600 mt-2">{analyticsData.fanCount.description}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">Sales (Last Year)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">${analyticsData.sales.value.toLocaleString()}</div>
                <Badge className="bg-green-50 text-green-700 border-green-200">
                  Top {analyticsData.sales.percentile}
                </Badge>
                <p className="text-sm text-gray-600 mt-2">{analyticsData.sales.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* Public Opinion Trends - Based on uploaded image */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Public Opinion Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-3">
                {analyticsData.publicOpinion.summary}
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Last updated: {analyticsData.publicOpinion.lastUpdated}</span>
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  Sentiment Score: {analyticsData.publicOpinion.score}/10
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Analytics Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">IP Overview</TabsTrigger>
              <TabsTrigger value="ai">AI Analytics</TabsTrigger>
              <TabsTrigger value="derivatives">Derivatives Market</TabsTrigger>
              <TabsTrigger value="social">Social Sentiment</TabsTrigger>
              <TabsTrigger value="news">Worldwide News</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Market Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {marketData.map((market, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm">{market.market}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{market.share}%</span>
                            <span className="text-xs text-gray-500">{market.revenue}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Growth Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-sm">Revenue Growth</span>
                        <span className="font-medium text-green-600">+25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Fan Growth</span>
                        <span className="font-medium text-green-600">+18%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Market Position</span>
                        <span className="font-medium text-blue-600">Top 15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Engagement Rate</span>
                        <span className="font-medium text-purple-600">8.7%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="ai" className="space-y-4">
              <div className="text-center py-8">
                <Activity className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium mb-2">AI Analytics</h3>
                <p className="text-gray-600 mb-4">Select the AI Analytics tab to view detailed insights.</p>
                <Button variant="outline">
                  <Target className="w-4 h-4 mr-2" />
                  View AI Insights
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="derivatives" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Derivatives Market Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">12</div>
                      <div className="text-sm text-blue-600">Active Derivatives</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">$89K</div>
                      <div className="text-sm text-green-600">Derivative Revenue</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">7.2%</div>
                      <div className="text-sm text-purple-600">Market Share</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="social" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Social Media Sentiment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {socialData.map((platform, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">{platform.platform}</div>
                          <div className="text-sm text-gray-600">{platform.mentions} mentions</div>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={platform.sentiment === 'positive' ? 'default' : 'secondary'}
                            className={platform.sentiment === 'positive' ? 'bg-green-500' : ''}
                          >
                            {platform.sentiment}
                          </Badge>
                          <div className="text-sm text-gray-600 mt-1">
                            {platform.engagement} engagement
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="news" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Worldwide News & Mentions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {newsData.map((news, index) => (
                      <div key={index} className="border-b pb-4 last:border-b-0">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-sm flex-1">{news.title}</h4>
                          <Badge 
                            variant="outline" 
                            className={`ml-2 ${news.relevance === 'high' ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'}`}
                          >
                            {news.relevance}
                          </Badge>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>{news.source}</span>
                          <span>{news.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};