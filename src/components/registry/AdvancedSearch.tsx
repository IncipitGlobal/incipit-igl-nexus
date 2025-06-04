
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Search, 
  Filter, 
  Settings,
  Zap,
  Target,
  Globe,
  Calendar,
  User,
  Building,
  FileText,
  Sliders,
  Star,
  Clock,
  ArrowRight,
  Database
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const AdvancedSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [selectedStatus, setSelectedStatus] = useState('active');

  const searchFilters = [
    { id: 'category', label: 'Category', options: ['All Categories', 'Software', 'Hardware', 'Design', 'Patent', 'Trademark'] },
    { id: 'region', label: 'Region', options: ['Global', 'North America', 'Europe', 'Asia-Pacific', 'Latin America'] },
    { id: 'status', label: 'Status', options: ['Active', 'Pending', 'Expired', 'Under Review'] },
    { id: 'value', label: 'Value Range', options: ['Any Value', '$0 - $50K', '$50K - $250K', '$250K - $1M', '$1M+'] }
  ];

  const recentSearches = [
    'AI-powered diagnostic tools',
    'Renewable energy patents',
    'Mobile app UI designs',
    'Blockchain authentication'
  ];

  const suggestedSearches = [
    { query: 'Machine Learning Healthcare', count: 234 },
    { query: 'Sustainable Technology', count: 156 },
    { query: 'Quantum Computing', count: 89 },
    { query: 'IoT Security', count: 178 }
  ];

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-blue-100 p-2 rounded-lg mr-3">
              <Search className="h-6 w-6 text-blue-600" />
            </div>
            Advanced Search
          </CardTitle>
          <Badge className="bg-blue-100 text-blue-800">
            <Database className="h-3 w-3 mr-1" />
            1.2M+ IPs
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Discover intellectual properties using advanced filters and AI-powered search capabilities
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Main Search Bar */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="Search by title, description, inventor, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-12 h-12 text-base"
            />
            <Button 
              size="sm" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* Quick Filters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="software">Software</SelectItem>
                <SelectItem value="hardware">Hardware</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="patent">Patent</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="global">Global</SelectItem>
                <SelectItem value="na">North America</SelectItem>
                <SelectItem value="eu">Europe</SelectItem>
                <SelectItem value="ap">Asia-Pacific</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="h-9">
              <Sliders className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Search Intelligence */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="h-5 w-5 text-blue-600" />
            <span className="font-medium text-blue-900">Search Intelligence</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">98.7%</div>
              <div className="text-blue-700">Match Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">&lt;0.5s</div>
              <div className="text-blue-700">Search Speed</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">24/7</div>
              <div className="text-blue-700">Index Updates</div>
            </div>
          </div>
        </div>

        {/* Recent Searches */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Recent Searches</h3>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-1" />
              Last 7 days
            </div>
          </div>
          
          <div className="space-y-2">
            {recentSearches.map((search, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-700">{search}</span>
                </div>
                <Button variant="ghost" size="sm">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Searches */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Trending Searches</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {suggestedSearches.map((suggestion, index) => (
              <Card key={index} className="border hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-sm text-gray-900">{suggestion.query}</h4>
                      <p className="text-xs text-gray-600">{suggestion.count} results</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        <Star className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Advanced Features */}
        <Card className="border-dashed border-blue-300 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-900">AI-Powered Features</span>
            </div>
            <p className="text-sm text-blue-700 mb-3">
              Use natural language queries, image search, or document similarity matching for more precise results
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                <FileText className="h-4 w-4 mr-2" />
                Document Search
              </Button>
              <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                <Target className="h-4 w-4 mr-2" />
                Semantic Search
              </Button>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default AdvancedSearch;
