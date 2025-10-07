
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Brain, 
  Search, 
  TrendingUp, 
  Eye, 
  Star,
  Filter,
  Zap,
  Target,
  Globe,
  Calendar,
  User,
  Loader2
} from 'lucide-react';
import CompareIPsModal from './CompareIPsModal';
import ExploreIPModal from './ExploreIPModal';
import AdvancedSearchModal from './AdvancedSearchModal';
import { toast } from '@/hooks/use-toast';

const AISimilarIPs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showExploreModal, setShowExploreModal] = useState(false);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [selectedIP, setSelectedIP] = useState<any>(null);

  const mockSimilarIPs = [
    {
      id: '1',
      title: 'Mobile App Authentication System',
      similarity: 94,
      category: 'Software',
      owner: 'TechFlow Inc.',
      registrationDate: '2024-01-12',
      country: 'United States',
      confidence: 'High',
      keyFeatures: ['Biometric Auth', 'Multi-Factor', 'OAuth Integration'],
      matchingPoints: ['UI Design Patterns', 'Security Architecture', 'User Flow']
    },
    {
      id: '2',
      title: 'Secure Login Interface Design',
      similarity: 87,
      category: 'Design',
      owner: 'DesignCorp',
      registrationDate: '2024-02-08',
      country: 'Canada',
      confidence: 'High',
      keyFeatures: ['Visual Design', 'UX Patterns', 'Accessibility'],
      matchingPoints: ['Color Scheme', 'Layout Structure', 'Interaction Design']
    },
    {
      id: '3',
      title: 'Enterprise Authentication Framework',
      similarity: 76,
      category: 'Software',
      owner: 'Enterprise Solutions Ltd.',
      registrationDate: '2023-11-20',
      country: 'United Kingdom',
      confidence: 'Medium',
      keyFeatures: ['SSO Integration', 'API Security', 'Admin Dashboard'],
      matchingPoints: ['Technical Architecture', 'Security Protocols']
    }
  ];

  const handleAnalyze = () => {
    if (!searchTerm.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      toast({
        title: "Analysis Complete",
        description: `Found ${mockSimilarIPs.length} similar IPs with high confidence matches.`,
      });
    }, 2000);
  };

  const handleViewDetails = (ip: any) => {
    setSelectedIP(ip);
    setShowExploreModal(true);
  };

  const handleCompare = (ip: any) => {
    setSelectedIP(ip);
    setShowCompareModal(true);
  };

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 90) return 'text-green-600 bg-green-100';
    if (similarity >= 70) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getConfidenceColor = (confidence: string) => {
    if (confidence === 'High') return 'text-green-600 bg-green-100';
    if (confidence === 'Medium') return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-purple-100 p-2 rounded-lg mr-3">
              <Brain className="h-6 w-6 text-purple-600" />
            </div>
            AI Similar IPs Discovery
          </CardTitle>
          <Badge className="bg-purple-100 text-purple-800">
            <Zap className="h-3 w-3 mr-1" />
            AI Powered
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Discover intellectual properties similar to your search using advanced AI analysis
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Search and Analysis */}
        <div className="space-y-4">
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Enter IP title, description, or upload file for analysis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !searchTerm.trim()}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Target className="h-4 w-4 mr-2" />
                  Analyze
                </>
              )}
            </Button>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Filter className="h-4 w-4 mr-1" />
              Category:
            </div>
            <div className="flex space-x-2">
              {['all', 'Software', 'Design', 'Patent'].map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="h-7 text-xs"
                >
                  {category === 'all' ? 'All' : category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Analysis Status */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Brain className="h-5 w-5 text-purple-600" />
            <span className="font-medium text-purple-900">AI Analysis Engine</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">98.7%</div>
              <div className="text-purple-700">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">2.3s</div>
              <div className="text-purple-700">Avg Speed</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">1.2M+</div>
              <div className="text-purple-700">IPs Indexed</div>
            </div>
          </div>
        </div>

        {/* Similar IPs Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Similar IPs Found</h3>
            <Badge variant="outline">{mockSimilarIPs.length} results</Badge>
          </div>

          <div className="space-y-3">
            {mockSimilarIPs.map((ip, index) => (
              <Card key={ip.id} className="border hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-1">{ip.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {ip.owner}
                        </div>
                        <div className="flex items-center">
                          <Globe className="h-3 w-3 mr-1" />
                          {ip.country}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {ip.registrationDate}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      <Badge className={getSimilarityColor(ip.similarity)}>
                        {ip.similarity}% Match
                      </Badge>
                      <Badge className={getConfidenceColor(ip.confidence)} variant="outline">
                        {ip.confidence} Confidence
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <span className="text-xs font-medium text-gray-700">Matching Points:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {ip.matchingPoints.map((point, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {point}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <span className="text-xs font-medium text-gray-700">Key Features:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {ip.keyFeatures.map((feature, idx) => (
                          <Badge key={idx} className="bg-blue-100 text-blue-800 text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t">
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="h-4 w-4 mr-1" />
                      AI Confidence Score: {ip.similarity}%
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => handleViewDetails(ip)}>
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700" onClick={() => handleCompare(ip)}>
                        Compare
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Advanced Options */}
        <Card className="border-dashed border-purple-300 bg-purple-50">
          <CardContent className="p-4 text-center">
            <div className="space-y-2">
              <h4 className="font-medium text-purple-900">Advanced AI Analysis</h4>
              <p className="text-sm text-purple-700">
                Upload documents, images, or provide detailed descriptions for deeper similarity analysis
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-purple-300 text-purple-700 hover:bg-purple-100"
                onClick={() => setShowAdvancedSearch(true)}
              >
                <TrendingUp className="h-4 w-4 mr-2" />
                Advanced Search
              </Button>
            </div>
          </CardContent>
        </Card>
      </CardContent>

      <CompareIPsModal 
        isOpen={showCompareModal} 
        onClose={() => setShowCompareModal(false)}
        selectedIPs={selectedIP ? [selectedIP] : []}
      />
      
      <ExploreIPModal 
        isOpen={showExploreModal} 
        onClose={() => setShowExploreModal(false)}
        ipData={selectedIP}
      />

      <AdvancedSearchModal
        isOpen={showAdvancedSearch}
        onClose={() => setShowAdvancedSearch(false)}
      />
    </Card>
  );
};

export default AISimilarIPs;
