
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Globe,
  Calendar,
  Target,
  Activity,
  PieChart,
  LineChart,
  ArrowUp,
  ArrowDown,
  Eye,
  Download,
  RefreshCw
} from 'lucide-react';
import InvestmentReportModal from './InvestmentReportModal';
import { toast } from '@/hooks/use-toast';

const MarketAnalytics: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6months');
  const [selectedMetric, setSelectedMetric] = useState('volume');
  const [showInvestmentReport, setShowInvestmentReport] = useState(false);

  const marketMetrics = [
    {
      title: 'Total Market Volume',
      value: '$12.4B',
      change: '+23.5%',
      trend: 'up',
      description: 'Global IP licensing market'
    },
    {
      title: 'Average IP Value',
      value: '$287K',
      change: '+8.2%',
      trend: 'up',
      description: 'Median transaction value'
    },
    {
      title: 'Active Listings',
      value: '45.2K',
      change: '-2.1%',
      trend: 'down',
      description: 'Available for licensing'
    },
    {
      title: 'Monthly Transactions',
      value: '1,847',
      change: '+15.7%',
      trend: 'up',
      description: 'Completed deals'
    }
  ];

  const topCategories = [
    { name: 'AI & Machine Learning', value: 28.5, growth: '+34%', color: 'bg-blue-500' },
    { name: 'Healthcare Technology', value: 22.3, growth: '+28%', color: 'bg-green-500' },
    { name: 'Fintech Solutions', value: 18.7, growth: '+19%', color: 'bg-purple-500' },
    { name: 'IoT & Connectivity', value: 15.2, growth: '+22%', color: 'bg-orange-500' },
    { name: 'Clean Energy', value: 15.3, growth: '+45%', color: 'bg-emerald-500' }
  ];

  const regionalData = [
    { region: 'North America', share: 42.3, volume: '$5.2B', trend: 'up' },
    { region: 'Europe', share: 28.7, volume: '$3.6B', trend: 'up' },
    { region: 'Asia-Pacific', share: 24.1, volume: '$3.0B', trend: 'up' },
    { region: 'Others', share: 4.9, volume: '$0.6B', trend: 'neutral' }
  ];

  const timeframeOptions = [
    { id: '1month', label: '1M' },
    { id: '3months', label: '3M' },
    { id: '6months', label: '6M' },
    { id: '1year', label: '1Y' },
    { id: 'all', label: 'All' }
  ];

  const handleRefresh = () => {
    toast({
      title: "Data Refreshed",
      description: "Market data has been updated with the latest information.",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your analytics report is being generated...",
    });
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-green-100 p-2 rounded-lg mr-3">
              <BarChart3 className="h-6 w-6 text-green-600" />
            </div>
            Market Analytics
          </CardTitle>
          <Badge className="bg-green-100 text-green-800">
            <Activity className="h-3 w-3 mr-1" />
            Live Data
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Real-time market insights and trends for intellectual property licensing and valuation
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Time Frame Selection */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-1">
            {timeframeOptions.map((option) => (
              <Button
                key={option.id}
                variant={selectedTimeframe === option.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeframe(option.id)}
                className="h-8"
              >
                {option.label}
              </Button>
            ))}
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {marketMetrics.map((metric, index) => (
            <Card key={index} className="border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-1 rounded ${metric.trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {metric.trend === 'up' ? (
                      <TrendingUp className={`h-4 w-4 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${metric.trend === 'up' ? 'text-green-700 border-green-300' : 'text-red-700 border-red-300'}`}
                  >
                    {metric.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                <div className="text-sm font-medium text-gray-700 mb-1">{metric.title}</div>
                <div className="text-xs text-gray-500">{metric.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Top Categories */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Top Performing Categories</h3>
          <div className="space-y-3">
            {topCategories.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                  <div>
                    <h4 className="font-medium text-gray-900">{category.name}</h4>
                    <p className="text-sm text-gray-600">{category.value}% market share</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-green-100 text-green-800">
                    <ArrowUp className="h-3 w-3 mr-1" />
                    {category.growth}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Analysis */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Regional Market Share</h3>
          <div className="space-y-3">
            {regionalData.map((region, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-gray-900">{region.region}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-600">{region.volume}</span>
                    <Badge variant="outline" className="text-xs">
                      {region.share}%
                    </Badge>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${region.share}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Insights */}
        <Card className="border-dashed border-green-300 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Target className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-900">Market Insights</span>
            </div>
            <div className="space-y-2 text-sm text-green-700">
              <p>• AI & Machine Learning IPs showing strongest growth (+34% YoY)</p>
              <p>• Clean Energy sector experiencing rapid expansion (+45% YoY)</p>
              <p>• Average transaction values increasing across all regions</p>
              <p>• North American market maintains dominance with 42.3% share</p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-3 border-green-300 text-green-700 hover:bg-green-100"
              onClick={() => setShowInvestmentReport(true)}
            >
              <LineChart className="h-4 w-4 mr-2" />
              View Detailed Report
            </Button>
          </CardContent>
        </Card>

        {/* Market Predictions Card */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  Market Predictions
                </h3>
                <p className="text-sm text-muted-foreground">12-Month Forecast</p>
              </div>
              <Badge className="bg-blue-600">AI Powered</Badge>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-green-600">+45%</div>
                <div className="text-xs text-muted-foreground">AI Sector Growth</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-blue-600">$15.8B</div>
                <div className="text-xs text-muted-foreground">Projected Volume</div>
              </div>
              <div className="text-center p-3 bg-white rounded-lg">
                <div className="text-2xl font-bold text-purple-600">5.2K</div>
                <div className="text-xs text-muted-foreground">New IPs/Month</div>
              </div>
            </div>
            <Button 
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={() => setShowInvestmentReport(true)}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Investment Report
            </Button>
          </CardContent>
        </Card>
      </CardContent>

      <InvestmentReportModal
        isOpen={showInvestmentReport}
        onClose={() => setShowInvestmentReport(false)}
      />
    </Card>
  );
};

export default MarketAnalytics;
