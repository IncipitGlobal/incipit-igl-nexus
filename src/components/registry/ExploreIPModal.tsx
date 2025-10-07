import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Eye, 
  Heart,
  Share2,
  Download,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Globe,
  Star,
  Shield,
  FileText,
  Image as ImageIcon,
  Video,
  Link as LinkIcon
} from 'lucide-react';

interface ExploreIPModalProps {
  isOpen: boolean;
  onClose: () => void;
  ipData?: any;
}

const ExploreIPModal: React.FC<ExploreIPModalProps> = ({ isOpen, onClose, ipData }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [isBookmarked, setIsBookmarked] = useState(false);

  const mockIPData = ipData || {
    title: 'AI-Powered Authentication System',
    description: 'Advanced biometric authentication system utilizing artificial intelligence for secure user verification across multiple platforms.',
    owner: 'TechFlow Inc.',
    category: 'Software / Security',
    registrationDate: '2024-01-12',
    country: 'United States',
    verificationScore: '95%',
    marketValue: '$450,000',
    brmScore: '9.2/10',
    licensingStatus: 'Available',
    views: 3847,
    bookmarks: 267,
    keyFeatures: [
      'Biometric facial recognition',
      'Multi-factor authentication',
      'OAuth 2.0 integration',
      'Real-time threat detection',
      'Cross-platform compatibility'
    ],
    technicalSpecs: [
      'Languages: Python, JavaScript, Go',
      'Frameworks: React, TensorFlow, Node.js',
      'Databases: PostgreSQL, Redis',
      'Cloud: AWS, Azure compatible'
    ],
    useCases: [
      'Enterprise security systems',
      'Financial applications',
      'Healthcare platforms',
      'Government services'
    ],
    marketInsights: {
      trend: '+34% growth YoY',
      demand: 'High',
      competition: 'Medium',
      projectedROI: '45-60%'
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">{mockIPData.title}</DialogTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {mockIPData.owner}
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  {mockIPData.country}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {mockIPData.registrationDate}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
              >
                <Heart className={`h-4 w-4 ${isBookmarked ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-4 gap-4 my-6">
          <Card>
            <CardContent className="p-4 text-center">
              <DollarSign className="h-5 w-5 mx-auto mb-2 text-green-600" />
              <div className="font-bold text-lg">{mockIPData.marketValue}</div>
              <div className="text-xs text-muted-foreground">Market Value</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Star className="h-5 w-5 mx-auto mb-2 text-yellow-600" />
              <div className="font-bold text-lg">{mockIPData.brmScore}</div>
              <div className="text-xs text-muted-foreground">BRM Score</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Shield className="h-5 w-5 mx-auto mb-2 text-blue-600" />
              <div className="font-bold text-lg">{mockIPData.verificationScore}</div>
              <div className="text-xs text-muted-foreground">Verified</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Eye className="h-5 w-5 mx-auto mb-2 text-purple-600" />
              <div className="font-bold text-lg">{mockIPData.views.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Views</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="technical">Technical</TabsTrigger>
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="licensing">Licensing</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4 mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Description</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {mockIPData.description}
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">Basic Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <Badge>{mockIPData.category}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <Badge className="bg-green-100 text-green-800">{mockIPData.licensingStatus}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bookmarks</span>
                      <span className="font-medium">{mockIPData.bookmarks}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">Market Insights</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Growth Trend</span>
                      <Badge className="bg-green-100 text-green-800">{mockIPData.marketInsights.trend}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Demand Level</span>
                      <Badge>{mockIPData.marketInsights.demand}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Projected ROI</span>
                      <span className="font-medium text-green-600">{mockIPData.marketInsights.projectedROI}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="features" className="space-y-4 mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Key Features</h3>
                <div className="grid grid-cols-2 gap-3">
                  {mockIPData.keyFeatures.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Use Cases</h3>
                <div className="space-y-2">
                  {mockIPData.useCases.map((useCase: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <TrendingUp className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>{useCase}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="technical" className="space-y-4 mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Technical Specifications</h3>
                <div className="space-y-3">
                  {mockIPData.technicalSpecs.map((spec: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 text-sm p-3 bg-secondary/50 rounded">
                      <FileText className="h-4 w-4 text-primary mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2 text-blue-900">Documentation Available</h3>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-blue-700 border-blue-300">
                    <FileText className="h-3 w-3 mr-1" />
                    API Docs
                  </Badge>
                  <Badge variant="outline" className="text-blue-700 border-blue-300">
                    <ImageIcon className="h-3 w-3 mr-1" />
                    Diagrams
                  </Badge>
                  <Badge variant="outline" className="text-blue-700 border-blue-300">
                    <Video className="h-3 w-3 mr-1" />
                    Tutorials
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="market" className="space-y-4 mt-6">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Market Performance</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Market Demand</span>
                        <span className="font-bold text-green-600">High</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">Competition Level</span>
                        <span className="font-bold text-orange-600">Medium</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '50%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Investment Metrics</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Value</span>
                      <span className="font-bold">{mockIPData.marketValue}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">12-Month Growth</span>
                      <Badge className="bg-green-100 text-green-800">+34%</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">ROI Projection</span>
                      <span className="font-bold text-green-600">{mockIPData.marketInsights.projectedROI}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="licensing" className="space-y-4 mt-6">
            <Card className="bg-gradient-to-r from-green-50 to-blue-50">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Licensing Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Licensing Status</span>
                    <Badge className="bg-green-600">Available for Licensing</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">License Type</span>
                    <Badge variant="outline">Exclusive / Non-Exclusive</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Minimum Duration</span>
                    <span className="font-medium">12 months</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Contact Owner</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Interested in licensing this IP? Contact the owner to discuss terms and pricing.
                </p>
                <Button className="w-full">
                  <LinkIcon className="h-4 w-4 mr-2" />
                  Request Licensing Information
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={onClose}>Close</Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Download Details
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExploreIPModal;