import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target,
  BarChart3,
  Star,
  Calendar,
  Globe,
  Shield,
  Zap,
  Award,
  Search,
  GitCompare,
  Download
} from 'lucide-react';
import IPCatalogBrowserModal from './IPCatalogBrowserModal';

interface CompareIPsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedIPs?: any[];
}

const CompareIPsModal: React.FC<CompareIPsModalProps> = ({ isOpen, onClose, selectedIPs: initialSelectedIPs }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showCatalogBrowser, setShowCatalogBrowser] = useState(false);
  const [selectedIPs, setSelectedIPs] = useState<any[]>(initialSelectedIPs || []);

  const handleSelectIP = (payload: { type: 'add' | 'remove', ip: any, allSelected: any[] }) => {
    setSelectedIPs(payload.allSelected);
    if (payload.allSelected.length >= 2) {
      setShowCatalogBrowser(false);
    }
  };

  // If no IPs selected, show selection screen
  if (selectedIPs.length === 0) {
    return (
      <>
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <GitCompare className="h-5 w-5 text-primary" />
                IP Comparison Tool
              </DialogTitle>
              <DialogDescription>
                Compare this IP with others in the Incipit catalog
              </DialogDescription>
            </DialogHeader>

            <div className="text-center py-12">
              <GitCompare className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">Select IPs to Compare</h3>
              <p className="text-muted-foreground mb-6">
                Choose similar IPs from the catalog to see detailed performance comparisons
              </p>
              <Button 
                size="lg"
                onClick={() => setShowCatalogBrowser(true)}
              >
                <Search className="h-4 w-4 mr-2" />
                Browse Catalog
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <IPCatalogBrowserModal
          isOpen={showCatalogBrowser}
          onClose={() => setShowCatalogBrowser(false)}
          onSelectIP={handleSelectIP}
          selectedIPs={selectedIPs}
          maxSelection={5}
        />
      </>
    );
  }

  const mockComparisonData = [
    {
      id: '1',
      title: 'AI Authentication System',
      owner: 'TechFlow Inc.',
      marketValue: '$450K',
      brmValue: '9.2/10',
      verificationScore: '95%',
      category: 'Software',
      registrationDate: '2024-01-12',
      country: 'United States',
      licensingPotential: 'High',
      growthTrend: '+34%',
      activeDeals: 23,
      socialScore: '8.7/10',
      riskLevel: 'Low'
    },
    {
      id: '2',
      title: 'Secure Login Design',
      owner: 'DesignCorp',
      marketValue: '$280K',
      brmValue: '8.5/10',
      verificationScore: '89%',
      category: 'Design',
      registrationDate: '2024-02-08',
      country: 'Canada',
      licensingPotential: 'Medium',
      growthTrend: '+18%',
      activeDeals: 12,
      socialScore: '7.9/10',
      riskLevel: 'Low'
    }
  ];

  const comparisonMetrics = [
    { label: 'Market Value', icon: DollarSign, key: 'marketValue' },
    { label: 'BRM Score', icon: Star, key: 'brmValue' },
    { label: 'Verification', icon: Shield, key: 'verificationScore' },
    { label: 'Growth Trend', icon: TrendingUp, key: 'growthTrend' },
    { label: 'Active Deals', icon: Users, key: 'activeDeals' },
    { label: 'Social Score', icon: Award, key: 'socialScore' },
    { label: 'Risk Level', icon: Target, key: 'riskLevel' }
  ];

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              IP Comparison Analysis
            </DialogTitle>
          </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="market">Market Analysis</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-6">
            <div className="grid grid-cols-2 gap-4">
              {mockComparisonData.map((ip) => (
                <Card key={ip.id} className="border-2">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-bold text-lg mb-2">{ip.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          {ip.owner}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Globe className="h-4 w-4" />
                          {ip.country}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Category</span>
                          <Badge>{ip.category}</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Registration</span>
                          <span className="text-sm font-medium">{ip.registrationDate}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Comparative Metrics</h3>
                <div className="space-y-3">
                  {comparisonMetrics.map((metric) => (
                    <div key={metric.key} className="grid grid-cols-3 gap-4 items-center">
                      <div className="flex items-center gap-2">
                        <metric.icon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{metric.label}</span>
                      </div>
                      {mockComparisonData.map((ip) => (
                        <div key={ip.id} className="text-center">
                          <span className="font-bold text-primary">{ip[metric.key as keyof typeof ip]}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="market" className="space-y-4 mt-6">
            <div className="grid grid-cols-2 gap-4">
              {mockComparisonData.map((ip) => (
                <Card key={ip.id}>
                  <CardContent className="p-6 space-y-4">
                    <h4 className="font-bold">{ip.title}</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Market Value</span>
                        <span className="font-bold text-green-600">{ip.marketValue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Growth Trend</span>
                        <Badge className="bg-green-100 text-green-800">{ip.growthTrend}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Licensing Potential</span>
                        <Badge>{ip.licensingPotential}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Active Deals</span>
                        <span className="font-bold">{ip.activeDeals}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-blue-900 mb-2">Market Intelligence</h4>
                    <p className="text-sm text-blue-700">
                      The first IP shows 89% higher market value with stronger growth trends. 
                      Both IPs have low risk profiles, making them solid investment opportunities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-4 mt-6">
            <div className="grid grid-cols-2 gap-4">
              {mockComparisonData.map((ip) => (
                <Card key={ip.id}>
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-4">{ip.title}</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm">Verification Score</span>
                          <span className="font-bold">{ip.verificationScore}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: ip.verificationScore }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm">BRM Value</span>
                          <span className="font-bold">{ip.brmValue}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${parseFloat(ip.brmValue) * 10}%` }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm">Social Score</span>
                          <span className="font-bold">{ip.socialScore}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${parseFloat(ip.socialScore) * 10}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4 mt-6">
            <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="h-5 w-5 text-purple-600" />
                  <h3 className="font-bold">AI-Powered Comparison Insights</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-purple-900">Key Findings</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>First IP demonstrates 60% stronger market performance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <DollarSign className="h-4 w-4 text-green-600 mt-0.5" />
                        <span>Higher licensing potential with 91% more active deal interest</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Shield className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span>Both IPs maintain excellent verification scores above 85%</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-purple-900">Investment Recommendation</h4>
                    <p className="text-sm">
                      Based on comprehensive analysis, the first IP offers superior ROI potential 
                      with established market presence and higher growth trajectory. Consider portfolio 
                      diversification by investing in both assets.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between items-center mt-6">
          <Button 
            variant="outline"
            onClick={() => setShowCatalogBrowser(true)}
          >
            <Search className="h-4 w-4 mr-2" />
            Add More IPs
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export Comparison Report
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>

    <IPCatalogBrowserModal
      isOpen={showCatalogBrowser}
      onClose={() => setShowCatalogBrowser(false)}
      onSelectIP={handleSelectIP}
      selectedIPs={selectedIPs}
      maxSelection={5}
    />
    </>
  );
};

export default CompareIPsModal;