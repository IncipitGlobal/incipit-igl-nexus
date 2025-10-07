import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Brain,
  TrendingUp,
  AlertTriangle,
  Target,
  Zap,
  BarChart3,
  Download,
  Star,
  DollarSign,
  Users,
  Calendar,
  Award
} from 'lucide-react';

interface AIReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIReportModal: React.FC<AIReportModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            AI-Generated Intelligence Report
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Report Header */}
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">Comprehensive Market Analysis</h3>
                  <p className="text-sm text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
                </div>
                <Badge className="bg-purple-600">
                  <Zap className="h-3 w-3 mr-1" />
                  AI Powered
                </Badge>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">94.5%</div>
                  <div className="text-xs text-muted-foreground">Confidence Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">1.2M</div>
                  <div className="text-xs text-muted-foreground">Data Points</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">$12.4B</div>
                  <div className="text-xs text-muted-foreground">Market Size</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">+67%</div>
                  <div className="text-xs text-muted-foreground">YoY Growth</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Market Overview */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Market Overview & Trends
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Key Findings</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>AI and Machine Learning IPs show strongest growth at +34% YoY, driven by enterprise adoption and automation demands</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Average IP valuation increased by 23.5% reaching $287K median value across all categories</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Users className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span>Monthly transaction volume up 15.7% with 1,847 completed licensing deals in the last period</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Regional Performance</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-secondary/50 rounded">
                      <div className="font-bold">North America</div>
                      <div className="text-sm text-muted-foreground">42.3% market share</div>
                      <Badge className="mt-2 bg-green-100 text-green-800">Leading</Badge>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded">
                      <div className="font-bold">Europe</div>
                      <div className="text-sm text-muted-foreground">28.7% market share</div>
                      <Badge className="mt-2 bg-blue-100 text-blue-800">Growing</Badge>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded">
                      <div className="font-bold">Asia-Pacific</div>
                      <div className="text-sm text-muted-foreground">24.1% market share</div>
                      <Badge className="mt-2 bg-purple-100 text-purple-800">Emerging</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Categories */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-600" />
                Top Performing Categories
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'AI & Machine Learning', share: 28.5, growth: '+34%', investment: 'High' },
                  { name: 'Healthcare Technology', share: 22.3, growth: '+28%', investment: 'High' },
                  { name: 'Fintech Solutions', share: 18.7, growth: '+19%', investment: 'Medium' },
                  { name: 'Clean Energy', share: 15.3, growth: '+45%', investment: 'Very High' }
                ].map((cat, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-semibold">{cat.name}</div>
                      <div className="text-sm text-muted-foreground">{cat.share}% market share</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-green-100 text-green-800">{cat.growth}</Badge>
                      <Badge variant="outline">{cat.investment} Potential</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Investment Recommendations */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                AI Investment Recommendations
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-green-600" />
                    <h4 className="font-semibold text-green-900">High Priority</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-green-800">
                    <li>• Focus on AI & Machine Learning sector with expected 45-60% ROI over 12-18 months</li>
                    <li>• Clean Energy IPs showing exceptional growth (+45%) with strong regulatory support</li>
                    <li>• Healthcare Technology benefiting from post-pandemic digital transformation</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <h4 className="font-semibold text-blue-900">12-Month Outlook</h4>
                  </div>
                  <p className="text-sm text-blue-800">
                    Market analysts predict continued strong performance with AI-related IPs leading growth. 
                    Recommended portfolio allocation: 40% AI/ML, 30% Healthcare, 20% FinTech, 10% Clean Energy.
                  </p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <h4 className="font-semibold text-orange-900">Risk Factors</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-orange-800">
                    <li>• Regulatory changes in AI governance may impact valuations</li>
                    <li>• Market saturation in certain FinTech subsectors</li>
                    <li>• Currency fluctuations affecting international transactions</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Report Footer */}
          <Card className="bg-secondary/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  <p>Report confidence: 94.5% • Data sources: 1.2M+ verified records</p>
                  <p>Last updated: {new Date().toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Brain className="h-4 w-4 mr-2" />
                    Request Update
                  </Button>
                  <Button>
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AIReportModal;