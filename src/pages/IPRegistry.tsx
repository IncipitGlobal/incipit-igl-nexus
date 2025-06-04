
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AISimilarIPs from '@/components/registry/AISimilarIPs';
import SmartRecommendations from '@/components/registry/SmartRecommendations';
import QuickAnalysisTool from '@/components/registry/QuickAnalysisTool';
import AdvancedSearch from '@/components/registry/AdvancedSearch';
import MarketAnalytics from '@/components/registry/MarketAnalytics';
import IPMonitoring from '@/components/registry/IPMonitoring';
import { 
  Brain, 
  Sparkles, 
  Zap, 
  ArrowRight, 
  Search,
  BarChart3,
  Shield,
  Target,
  Globe,
  TrendingUp,
  Crown,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const IPRegistry: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('discovery');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6 animate-fade-in">
              AI-Powered IP Registry
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Discover, analyze, and manage intellectual property with advanced artificial intelligence. 
              Get smart recommendations and instant insights for better IP decisions.
            </p>
            <div className="flex justify-center space-x-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-gray-100"
                onClick={() => navigate('/dashboard/global-ip-registry')}
              >
                <ArrowRight className="h-5 w-5 mr-2" />
                Explore Full Registry
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="bg-white rounded-lg shadow-sm border p-1">
            <TabsList className="grid w-full grid-cols-3 h-12">
              <TabsTrigger value="discovery" className="flex items-center space-x-2">
                <Brain className="h-4 w-4" />
                <span>AI Discovery</span>
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Market Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="monitoring" className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span>IP Monitoring</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* AI Discovery Tab */}
          <TabsContent value="discovery" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                AI-Powered IP Discovery
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Leverage artificial intelligence to discover similar IPs, get personalized recommendations, 
                and perform rapid analysis of intellectual property certificates.
              </p>
            </div>

            {/* Premium AI Features Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* AI Similar IPs Card */}
              <div className="relative">
                <div className="absolute -top-2 -right-2 z-10">
                  <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 shadow-lg">
                    <Crown className="h-3 w-3 mr-1" />
                    PREMIUM AI
                  </Badge>
                </div>
                <div className="h-full border-2 border-purple-200 rounded-lg bg-gradient-to-br from-purple-50 to-blue-50 p-1">
                  <AISimilarIPs />
                </div>
              </div>

              {/* Smart Recommendations Card */}
              <div className="relative">
                <div className="absolute -top-2 -right-2 z-10">
                  <Badge className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 py-1 shadow-lg">
                    <Star className="h-3 w-3 mr-1" />
                    PREMIUM AI
                  </Badge>
                </div>
                <div className="h-full border-2 border-green-200 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 p-1">
                  <SmartRecommendations />
                </div>
              </div>

              {/* Quick Analysis Tool Card */}
              <div className="relative">
                <div className="absolute -top-2 -right-2 z-10">
                  <Badge className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-3 py-1 shadow-lg">
                    <Zap className="h-3 w-3 mr-1" />
                    PREMIUM AI
                  </Badge>
                </div>
                <div className="h-full border-2 border-orange-200 rounded-lg bg-gradient-to-br from-orange-50 to-red-50 p-1">
                  <QuickAnalysisTool />
                </div>
              </div>
            </div>

            {/* Premium Value Proposition */}
            <Card className="bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 text-white mb-8">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <Crown className="h-6 w-6" />
                  <h3 className="text-xl font-bold">Supercharge IP Protection & Monetization Worldwide</h3>
                </div>
                <p className="text-blue-100 mb-4 max-w-2xl mx-auto">
                  Unlock the full power of AI-driven intellectual property management. 
                  Our premium features help you discover opportunities, assess risks, and maximize value across global markets.
                </p>
                <div className="flex justify-center space-x-6 text-sm">
                  <div className="flex items-center space-x-1">
                    <Brain className="h-4 w-4" />
                    <span>Advanced AI Analysis</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Globe className="h-4 w-4" />
                    <span>Global Market Intelligence</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Shield className="h-4 w-4" />
                    <span>Real-time Protection</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="lg:col-span-1">
                <AdvancedSearch />
              </div>
              <div className="lg:col-span-1">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="h-5 w-5 mr-2 text-purple-600" />
                      AI Insights Dashboard
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h3 className="font-semibold text-purple-900 mb-2">Today's AI Insights</h3>
                      <div className="space-y-2 text-sm text-purple-700">
                        <p>• 15 new similar IPs discovered in your focus areas</p>
                        <p>• 3 high-value licensing opportunities identified</p>
                        <p>• Market demand increased 23% for AI-related patents</p>
                        <p>• 2 potential infringement risks detected</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">98.7%</div>
                        <div className="text-sm text-gray-600">AI Accuracy</div>
                      </div>
                      <div className="text-center p-3 border rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">1.2M+</div>
                        <div className="text-sm text-gray-600">IPs Analyzed</div>
                      </div>
                    </div>

                    <Button className="w-full bg-purple-600 hover:bg-purple-700">
                      <Sparkles className="h-4 w-4 mr-2" />
                      View Full AI Report
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Market Analytics Tab */}
          <TabsContent value="analytics" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Market Intelligence & Analytics
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Access real-time market data, trends, and insights to make informed IP investment decisions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="lg:col-span-1">
                <MarketAnalytics />
              </div>
              <div className="lg:col-span-1">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                      Market Predictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h3 className="font-semibold text-green-900 mb-3">Next Quarter Forecast</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">AI/ML Patents</span>
                          <Badge className="bg-green-100 text-green-800">+28%</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">Healthcare Tech</span>
                          <Badge className="bg-green-100 text-green-800">+22%</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">Clean Energy</span>
                          <Badge className="bg-green-100 text-green-800">+35%</Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-900">Investment Recommendations</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p>• Focus on AI healthcare applications for maximum ROI</p>
                        <p>• Sustainable technology showing strong growth trajectory</p>
                        <p>• Consider geographic expansion in Asia-Pacific markets</p>
                      </div>
                    </div>

                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Generate Investment Report
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* IP Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Intelligent IP Protection
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Monitor your intellectual property portfolio with real-time alerts for infringement, 
                renewals, and competitive intelligence.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              <IPMonitoring />
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Explore the Full IP Registry?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Access our comprehensive database of verified intellectual property certificates 
              from around the world. Search, verify, and discover new opportunities.
            </p>
            <div className="flex justify-center space-x-4">
              <Button 
                size="lg" 
                onClick={() => navigate('/dashboard/global-ip-registry')}
              >
                <Globe className="h-5 w-5 mr-2" />
                View Full Registry
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/dashboard')}
              >
                Go to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default IPRegistry;
