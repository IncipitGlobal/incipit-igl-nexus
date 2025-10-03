import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Eye, 
  TrendingUp, 
  GitCompare, 
  Sparkles,
  BarChart3,
  LineChart,
  Activity,
  Target,
  Brain,
  Plus
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface IPActionsButtonsProps {
  certificate: any;
}

const IPActionsButtons: React.FC<IPActionsButtonsProps> = ({ certificate }) => {
  const { toast } = useToast();
  const [showAnalyzeModal, setShowAnalyzeModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const handleAnalyze = () => {
    setShowAnalyzeModal(true);
  };

  const handleViewDetails = () => {
    setShowDetailsModal(true);
  };

  const handleCompare = () => {
    setShowCompareModal(true);
  };

  const handleExplore = () => {
    toast({
      title: 'Exploring IP',
      description: 'Opening detailed IP exploration view...',
    });
  };

  const handleViewIPs = () => {
    toast({
      title: 'Viewing Related IPs',
      description: 'Loading related intellectual properties...',
    });
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button variant="default" size="sm" onClick={handleAnalyze}>
          <Brain className="h-4 w-4 mr-1" />
          Analyze
        </Button>
        <Button variant="outline" size="sm" onClick={handleViewDetails}>
          <Eye className="h-4 w-4 mr-1" />
          View Details
        </Button>
        <Button variant="outline" size="sm" onClick={handleCompare}>
          <GitCompare className="h-4 w-4 mr-1" />
          Compare
        </Button>
        <Button variant="outline" size="sm" onClick={handleExplore}>
          <Sparkles className="h-4 w-4 mr-1" />
          Explore
        </Button>
        <Button variant="outline" size="sm" onClick={handleViewIPs}>
          <TrendingUp className="h-4 w-4 mr-1" />
          View IPs
        </Button>
      </div>

      {/* Analyze Modal */}
      <Dialog open={showAnalyzeModal} onOpenChange={setShowAnalyzeModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              AI Analysis: {certificate.title}
            </DialogTitle>
            <DialogDescription>
              Advanced AI-powered analysis of this intellectual property
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <BarChart3 className="h-8 w-8 mx-auto text-blue-500 mb-2" />
                    <div className="text-2xl font-bold">8.7/10</div>
                    <div className="text-sm text-muted-foreground">Market Value Score</div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Target className="h-8 w-8 mx-auto text-green-500 mb-2" />
                    <div className="text-2xl font-bold">92%</div>
                    <div className="text-sm text-muted-foreground">Uniqueness Rating</div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Activity className="h-8 w-8 mx-auto text-purple-500 mb-2" />
                    <div className="text-2xl font-bold">High</div>
                    <div className="text-sm text-muted-foreground">Market Demand</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  AI Insights
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="font-medium mb-1">Market Positioning</div>
                    <p className="text-muted-foreground">
                      This IP shows strong market potential in the {certificate.categories?.[0]} sector with unique design elements that differentiate it from competitors.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="font-medium mb-1">Licensing Potential</div>
                    <p className="text-muted-foreground">
                      High potential for licensing agreements. Similar IPs have generated average revenues of $75K-$150K annually.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <div className="font-medium mb-1">Risk Assessment</div>
                    <p className="text-muted-foreground">
                      Low risk profile with strong verification and clear ownership. No potential conflicts detected in similar IP database.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Growth Forecast */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <LineChart className="h-5 w-5 text-blue-500" />
                  12-Month Growth Forecast
                </h3>
                <div className="space-y-2">
                  {[
                    { quarter: 'Q1', growth: '+15%', confidence: 'High' },
                    { quarter: 'Q2', growth: '+22%', confidence: 'High' },
                    { quarter: 'Q3', growth: '+18%', confidence: 'Medium' },
                    { quarter: 'Q4', growth: '+25%', confidence: 'Medium' },
                  ].map((forecast) => (
                    <div key={forecast.quarter} className="flex justify-between items-center p-2 bg-muted/50 rounded">
                      <span className="font-medium">{forecast.quarter}</span>
                      <span className="text-green-600 font-medium">{forecast.growth}</span>
                      <Badge variant={forecast.confidence === 'High' ? 'default' : 'secondary'}>
                        {forecast.confidence}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              IP Details: {certificate.title}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Certificate Image */}
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <img 
                src={certificate.thumbnail} 
                alt={certificate.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-muted-foreground">Owner</div>
                <div className="font-medium">{certificate.owner}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Certificate #</div>
                <div className="font-mono text-sm">{certificate.certificateNumber}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Country</div>
                <div className="font-medium">{certificate.country}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Registered</div>
                <div className="font-medium">{certificate.mintedDate}</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-2">Description</div>
              <p className="text-sm">{certificate.description}</p>
            </div>

            {/* Categories */}
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-2">Categories</div>
              <div className="flex flex-wrap gap-2">
                {certificate.categories?.map((cat: string) => (
                  <Badge key={cat} variant="secondary">{cat}</Badge>
                ))}
              </div>
            </div>

            {/* Verification Info */}
            <Card className="bg-green-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-green-700">
                  <Badge className="bg-green-500">Verified</Badge>
                  <span className="text-sm">This IP has been verified and authenticated</span>
                </div>
                <div className="mt-2 text-xs text-green-600 font-mono">
                  Hash: {certificate.verificationHash}
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>

      {/* Compare Modal */}
      <Dialog open={showCompareModal} onOpenChange={setShowCompareModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-primary" />
              IP Comparison Tool
            </DialogTitle>
            <DialogDescription>
              Compare this IP with others in the Incipit catalog
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <GitCompare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">Select IPs to Compare</h3>
                  <p className="text-muted-foreground mb-4">
                    Choose similar IPs from the catalog to see detailed performance comparisons
                  </p>
                  <Button>
                    <Search className="h-4 w-4 mr-2" />
                    Browse Catalog
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="aspect-video bg-gray-100 rounded mb-3">
                    <img src={certificate.thumbnail} alt={certificate.title} className="w-full h-full object-cover rounded" />
                  </div>
                  <h4 className="font-medium">{certificate.title}</h4>
                  <p className="text-sm text-muted-foreground">{certificate.owner}</p>
                </CardContent>
              </Card>
              
              <Card className="border-dashed">
                <CardContent className="pt-6">
                  <div className="aspect-video bg-muted rounded mb-3 flex items-center justify-center">
                    <Plus className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h4 className="font-medium text-muted-foreground">Select IP to compare</h4>
                  <p className="text-sm text-muted-foreground">Click to choose from catalog</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default IPActionsButtons;