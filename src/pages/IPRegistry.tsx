
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AISimilarIPs from '@/components/registry/AISimilarIPs';
import SmartRecommendations from '@/components/registry/SmartRecommendations';
import QuickAnalysisTool from '@/components/registry/QuickAnalysisTool';
import { Brain, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const IPRegistry: React.FC = () => {
  const navigate = useNavigate();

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
        {/* Introduction Section */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Advanced IP Discovery & Analysis
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Harness the power of artificial intelligence to discover similar IPs, get smart recommendations, 
            and perform rapid analysis of intellectual property certificates.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* AI Similar IPs */}
          <div className="lg:col-span-1">
            <AISimilarIPs />
          </div>

          {/* Smart Recommendations */}
          <div className="lg:col-span-1">
            <SmartRecommendations />
          </div>

          {/* Quick Analysis Tool */}
          <div className="lg:col-span-1">
            <QuickAnalysisTool />
          </div>
        </div>

        {/* Call to Action Section */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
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
                <Brain className="h-5 w-5 mr-2" />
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
    </div>
  );
};

export default IPRegistry;
