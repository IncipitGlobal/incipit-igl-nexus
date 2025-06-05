
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Sparkles, 
  Target,
  Crown,
  Zap,
  TrendingUp,
  Shield,
  BarChart3
} from 'lucide-react';
import AISimilarIPs from './AISimilarIPs';
import SmartRecommendations from './SmartRecommendations';
import QuickAnalysisTool from './QuickAnalysisTool';
import AdvancedSearch from './AdvancedSearch';

const AIDiscoverySection: React.FC = () => {
  return (
    <div className="w-full max-w-full overflow-hidden">
      {/* Header Section */}
      <div className="text-center mb-8 px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          AI-Powered IP Discovery
        </h2>
        <p className="text-lg text-gray-600 max-w-4xl mx-auto">
          Leverage artificial intelligence to discover similar IPs, get personalized recommendations, 
          and perform rapid analysis of intellectual property certificates.
        </p>
      </div>

      {/* Premium AI Tools Grid */}
      <div className="w-full mb-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <div className="relative w-full">
            <Badge className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <Crown className="h-3 w-3 mr-1" />
              Premium AI
            </Badge>
            <AISimilarIPs />
          </div>
          
          <div className="relative w-full">
            <Badge className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <Crown className="h-3 w-3 mr-1" />
              Premium AI
            </Badge>
            <SmartRecommendations />
          </div>
          
          <div className="relative w-full">
            <Badge className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <Crown className="h-3 w-3 mr-1" />
              Premium AI
            </Badge>
            <QuickAnalysisTool />
          </div>
        </div>
      </div>

      {/* Secondary Tools */}
      <div className="w-full px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <div className="w-full">
            <AdvancedSearch />
          </div>
          
          <Card className="h-full border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 w-full">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <div className="bg-purple-100 p-2 rounded-lg mr-3">
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
                AI Insights Dashboard
                <Badge className="ml-2 bg-purple-600 text-white text-xs">
                  Premium
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white border border-purple-200 rounded-lg p-4">
                <h3 className="font-semibold text-purple-900 mb-2 flex items-center text-sm">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Today's AI Insights
                </h3>
                <div className="space-y-2 text-xs text-purple-700">
                  <p>• 15 new similar IPs discovered in your focus areas</p>
                  <p>• 3 high-value licensing opportunities identified</p>
                  <p>• Market demand increased 23% for AI-related patents</p>
                  <p>• 2 potential infringement risks detected</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white border border-purple-200 rounded-lg">
                  <div className="text-xl font-bold text-purple-600">98.7%</div>
                  <div className="text-xs text-gray-600">AI Accuracy</div>
                </div>
                <div className="text-center p-3 bg-white border border-purple-200 rounded-lg">
                  <div className="text-xl font-bold text-purple-600">1.2M+</div>
                  <div className="text-xs text-gray-600">IPs Analyzed</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center text-sm">
                  <Zap className="h-4 w-4 mr-2" />
                  Supercharge IP Protection Worldwide
                </h4>
                <p className="text-xs text-purple-100 mb-3">
                  Premium AI features help maximize your IP monetization potential with intelligent global insights.
                </p>
                <div className="flex items-center space-x-4 text-xs">
                  <div className="flex items-center">
                    <Shield className="h-3 w-3 mr-1" />
                    <span>Enhanced Protection</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    <span>Market Intelligence</span>
                  </div>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Full AI Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIDiscoverySection;
