
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  TrendingUp, 
  Eye, 
  Star,
  Filter,
  Clock,
  Users,
  DollarSign,
  Target,
  BarChart3,
  Zap,
  ArrowRight,
  Globe,
  Calendar
} from 'lucide-react';
import ExploreIPModal from './ExploreIPModal';
import ViewIPsModal from './ViewIPsModal';
import AIReportModal from './AIReportModal';
import { toast } from '@/hooks/use-toast';

const SmartRecommendations: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('trending');
  const [showExploreModal, setShowExploreModal] = useState(false);
  const [showViewIPsModal, setShowViewIPsModal] = useState(false);
  const [showAIReport, setShowAIReport] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const mockRecommendations = [
    {
      id: '1',
      title: 'Sustainable Tech Innovations',
      category: 'Green Technology',
      trendScore: 95,
      growth: '+234%',
      activeIPs: 1247,
      avgValue: '$125K',
      description: 'Renewable energy solutions and sustainable manufacturing processes',
      tags: ['Solar Energy', 'Battery Tech', 'Carbon Capture'],
      region: 'Global',
      opportunity: 'High Investment Potential'
    },
    {
      id: '2',
      title: 'AI-Powered Healthcare Diagnostics',
      category: 'Medical Technology',
      trendScore: 89,
      growth: '+189%',
      activeIPs: 892,
      avgValue: '$340K',
      description: 'Machine learning algorithms for medical imaging and diagnosis',
      tags: ['Medical AI', 'Diagnostics', 'Healthcare'],
      region: 'North America',
      opportunity: 'Emerging Market'
    },
    {
      id: '3',
      title: 'Quantum Computing Applications',
      category: 'Advanced Computing',
      trendScore: 84,
      growth: '+156%',
      activeIPs: 423,
      avgValue: '$890K',
      description: 'Quantum algorithms and computing hardware innovations',
      tags: ['Quantum', 'Computing', 'Algorithms'],
      region: 'Asia-Pacific',
      opportunity: 'Future Technology'
    },
    {
      id: '4',
      title: 'Autonomous Vehicle Systems',
      category: 'Transportation',
      trendScore: 78,
      growth: '+98%',
      activeIPs: 2156,
      avgValue: '$275K',
      description: 'Self-driving technology and vehicle automation systems',
      tags: ['Autonomous', 'Vehicles', 'Sensors'],
      region: 'Europe',
      opportunity: 'Market Ready'
    }
  ];

  const filterOptions = [
    { id: 'trending', label: 'Trending Now', icon: TrendingUp },
    { id: 'high-value', label: 'High Value', icon: DollarSign },
    { id: 'emerging', label: 'Emerging', icon: Sparkles },
    { id: 'popular', label: 'Most Popular', icon: Users }
  ];

  const getTrendColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-orange-600 bg-orange-100';
    return 'text-blue-600 bg-blue-100';
  };

  const getOpportunityColor = (opportunity: string) => {
    switch (opportunity) {
      case 'High Investment Potential': return 'bg-green-100 text-green-800';
      case 'Emerging Market': return 'bg-blue-100 text-blue-800';
      case 'Future Technology': return 'bg-purple-100 text-purple-800';
      case 'Market Ready': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleExplore = (category: string) => {
    setSelectedCategory(category);
    setShowExploreModal(true);
  };

  const handleViewIPs = (category: string) => {
    setSelectedCategory(category);
    setShowViewIPsModal(true);
  };

  const handleFilterChange = (filterId: string) => {
    setSelectedFilter(filterId);
    toast({
      title: "Filter Applied",
      description: `Showing ${filterId.replace('-', ' ')} recommendations`,
    });
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-green-100 p-2 rounded-lg mr-3">
              <Sparkles className="h-6 w-6 text-green-600" />
            </div>
            Smart Recommendations
          </CardTitle>
          <Badge className="bg-green-100 text-green-800">
            <Target className="h-3 w-3 mr-1" />
            Personalized
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Discover trending IP categories and investment opportunities based on market intelligence
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Filter Options */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Recommendation Filters</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {filterOptions.map((filter) => (
              <Button
                key={filter.id}
                variant={selectedFilter === filter.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleFilterChange(filter.id)}
                className="flex items-center justify-center h-9"
              >
                <filter.icon className="h-3 w-3 mr-1" />
                <span className="text-xs">{filter.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Market Intelligence */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <BarChart3 className="h-5 w-5 text-green-600" />
            <span className="font-medium text-green-900">Market Intelligence</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">$12.4B</div>
              <div className="text-green-700">Market Volume</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">+67%</div>
              <div className="text-green-700">YoY Growth</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">4.2K</div>
              <div className="text-green-700">New IPs/Month</div>
            </div>
          </div>
        </div>

        {/* Recommendations List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Recommended Categories</h3>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-1" />
              Updated 2 hours ago
            </div>
          </div>

          <div className="space-y-3">
            {mockRecommendations.map((rec, index) => (
              <Card key={rec.id} className="border hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-gray-900">{rec.title}</h4>
                        <Badge className={getTrendColor(rec.trendScore)}>
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {rec.trendScore}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {rec.tags.map((tag, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Badge className={getOpportunityColor(rec.opportunity)} variant="outline">
                      {rec.opportunity}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div className="text-center">
                      <div className="text-sm font-bold text-gray-900">{rec.growth}</div>
                      <div className="text-xs text-gray-600">Growth Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-gray-900">{rec.activeIPs}</div>
                      <div className="text-xs text-gray-600">Active IPs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-gray-900">{rec.avgValue}</div>
                      <div className="text-xs text-gray-600">Avg Value</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-gray-900 flex items-center justify-center">
                        <Globe className="h-3 w-3 mr-1" />
                        {rec.region}
                      </div>
                      <div className="text-xs text-gray-600">Primary Market</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Star className="h-4 w-4" />
                      <span>Recommendation Score: {rec.trendScore}/100</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => handleExplore(rec.category)}>
                        <Eye className="h-3 w-3 mr-1" />
                        Explore
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => handleViewIPs(rec.category)}>
                        <ArrowRight className="h-3 w-3 mr-1" />
                        View IPs
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Investment Insights */}
        <Card className="border-dashed border-green-300 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-900">AI Investment Insight</span>
            </div>
            <p className="text-sm text-green-700 mb-3">
              Based on your portfolio and market trends, we recommend focusing on sustainable technology 
              and AI-powered healthcare for the next quarter.
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              className="border-green-300 text-green-700 hover:bg-green-100"
              onClick={() => setShowAIReport(true)}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              View Full AI Report
            </Button>
          </CardContent>
        </Card>
      </CardContent>

      <ExploreIPModal 
        isOpen={showExploreModal} 
        onClose={() => setShowExploreModal(false)}
      />

      <ViewIPsModal
        isOpen={showViewIPsModal}
        onClose={() => setShowViewIPsModal(false)}
        category={selectedCategory}
      />

      <AIReportModal
        isOpen={showAIReport}
        onClose={() => setShowAIReport(false)}
      />
    </Card>
  );
};

export default SmartRecommendations;
