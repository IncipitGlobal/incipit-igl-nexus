
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  Sparkles, 
  Zap, 
  TrendingUp,
  Eye,
  Search,
  Filter,
  Grid3X3,
  List,
  ArrowRight,
  Target,
  BarChart3
} from 'lucide-react';
import AISimilarIPs from '@/components/registry/AISimilarIPs';
import SmartRecommendations from '@/components/registry/SmartRecommendations';
import QuickAnalysisTool from '@/components/registry/QuickAnalysisTool';
import ActionButtons from '@/components/registry/ActionButtons';

const IPRegistry: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'similar' | 'recommendations' | 'analysis'>('similar');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isBuying, setIsBuying] = useState(false);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => setIsVerifying(false), 2000);
  };

  const handleBuyIP = () => {
    setIsBuying(true);
    setTimeout(() => setIsBuying(false), 2000);
  };

  const handleClose = () => {
    console.log('Closing action');
  };

  const tabs = [
    {
      id: 'similar' as const,
      title: 'AI Similar IPs',
      icon: Brain,
      description: 'Discover similar intellectual properties',
      color: 'purple'
    },
    {
      id: 'recommendations' as const,
      title: 'Smart Recommendations',
      icon: Sparkles,
      description: 'Get personalized IP suggestions',
      color: 'green'
    },
    {
      id: 'analysis' as const,
      title: 'Quick Analysis',
      icon: Zap,
      description: 'Rapid IP certificate analysis',
      color: 'orange'
    }
  ];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'similar':
        return <AISimilarIPs />;
      case 'recommendations':
        return <SmartRecommendations />;
      case 'analysis':
        return <QuickAnalysisTool />;
      default:
        return <AISimilarIPs />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              AI-Powered IP Registry
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Leverage advanced AI to discover, analyze, and manage intellectual property assets with unprecedented precision
            </p>
            
            {/* Feature Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                { icon: Brain, value: '1.2M+', label: 'IPs Analyzed', color: 'purple-300' },
                { icon: TrendingUp, value: '98.7%', label: 'Accuracy Rate', color: 'green-300' },
                { icon: Zap, value: '2.3s', label: 'Avg Analysis Time', color: 'orange-300' }
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className="bg-white/10 rounded-xl p-6 backdrop-blur-sm animate-scale-in hover:scale-105 transition-transform"
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <div className="flex items-center justify-center mb-3">
                    <stat.icon className={`h-8 w-8 text-${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-blue-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Choose Your AI Tool</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tabs.map((tab) => (
              <Card 
                key={tab.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border-2 ${
                  activeTab === tab.id 
                    ? `border-${tab.color}-500 bg-${tab.color}-50` 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-${tab.color}-100 mb-4`}>
                    <tab.icon className={`h-8 w-8 text-${tab.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{tab.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{tab.description}</p>
                  {activeTab === tab.id && (
                    <Badge className={`bg-${tab.color}-100 text-${tab.color}-800`}>
                      Active
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Active Component */}
        <div className="animate-fade-in">
          {renderActiveComponent()}
        </div>

        {/* Action Buttons */}
        <ActionButtons
          onVerify={handleVerify}
          onBuyIP={handleBuyIP}
          onClose={handleClose}
          isVerifying={isVerifying}
          isBuying={isBuying}
        />

        {/* Additional Features Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-blue-200 bg-blue-50 hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Search className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-blue-900 mb-2">Advanced Search</h4>
              <p className="text-sm text-blue-700 mb-4">
                Search through millions of IP records with AI-powered filters
              </p>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                <Search className="h-4 w-4 mr-2" />
                Start Search
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50 hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <BarChart3 className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-green-900 mb-2">Market Analytics</h4>
              <p className="text-sm text-green-700 mb-4">
                Get insights into IP market trends and valuations
              </p>
              <Button variant="outline" size="sm" className="border-green-300 text-green-700 hover:bg-green-100">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analytics
              </Button>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-purple-50 hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Target className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-purple-900 mb-2">IP Monitoring</h4>
              <p className="text-sm text-purple-700 mb-4">
                Track and monitor IP assets for infringement detection
              </p>
              <Button variant="outline" size="sm" className="border-purple-300 text-purple-700 hover:bg-purple-100">
                <Target className="h-4 w-4 mr-2" />
                Start Monitoring
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default IPRegistry;
