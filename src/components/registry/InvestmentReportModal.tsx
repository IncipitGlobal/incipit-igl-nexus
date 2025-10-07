import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  TrendingUp,
  DollarSign,
  Target,
  Calendar,
  BarChart3,
  Download,
  PieChart,
  LineChart,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface InvestmentReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InvestmentReportModal: React.FC<InvestmentReportModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-green-600" />
            Investment Opportunity Report
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Executive Summary */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold mb-4">Executive Summary</h3>
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">$12.4B</div>
                  <div className="text-xs text-muted-foreground">Total Market</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">+67%</div>
                  <div className="text-xs text-muted-foreground">YoY Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">4.2K</div>
                  <div className="text-xs text-muted-foreground">New IPs/Month</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">45-60%</div>
                  <div className="text-xs text-muted-foreground">Projected ROI</div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                This report analyzes current market conditions, identifies high-potential investment 
                opportunities, and provides actionable recommendations for IP portfolio growth.
              </p>
            </CardContent>
          </Card>

          {/* Market Predictions */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                12-Month Market Predictions
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">AI & ML Sector</span>
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">+45%</div>
                    <div className="text-xs text-muted-foreground mt-1">Expected Growth</div>
                    <Badge className="mt-2 bg-green-100 text-green-800">High Confidence</Badge>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Healthcare Tech</span>
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">+38%</div>
                    <div className="text-xs text-muted-foreground mt-1">Expected Growth</div>
                    <Badge className="mt-2 bg-green-100 text-green-800">High Confidence</Badge>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">FinTech</span>
                      <ArrowUpRight className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-blue-600">+22%</div>
                    <div className="text-xs text-muted-foreground mt-1">Expected Growth</div>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">Medium Confidence</Badge>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Market Drivers</h4>
                  <ul className="space-y-1 text-sm text-blue-800">
                    <li>• Increased enterprise AI adoption accelerating demand</li>
                    <li>• Regulatory support for clean energy and healthcare innovation</li>
                    <li>• Rising cybersecurity concerns driving security IP demand</li>
                    <li>• Continued digital transformation across industries</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Investment Opportunities */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Top Investment Opportunities
              </h3>
              <div className="space-y-3">
                {[
                  {
                    title: 'AI-Powered Automation Suite',
                    value: '$680K',
                    roi: '58%',
                    risk: 'Low',
                    timeline: '12-18 months',
                    status: 'hot'
                  },
                  {
                    title: 'Quantum Encryption Protocol',
                    value: '$890K',
                    roi: '72%',
                    risk: 'Medium',
                    timeline: '18-24 months',
                    status: 'hot'
                  },
                  {
                    title: 'Healthcare Diagnostics AI',
                    value: '$450K',
                    roi: '45%',
                    risk: 'Low',
                    timeline: '12-15 months',
                    status: 'good'
                  },
                  {
                    title: 'Blockchain Identity Platform',
                    value: '$520K',
                    roi: '41%',
                    risk: 'Medium',
                    timeline: '15-20 months',
                    status: 'good'
                  }
                ].map((opp, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{opp.title}</h4>
                            {opp.status === 'hot' && (
                              <Badge className="bg-red-100 text-red-800">🔥 Hot</Badge>
                            )}
                          </div>
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <div className="text-muted-foreground">Value</div>
                              <div className="font-bold">{opp.value}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Projected ROI</div>
                              <div className="font-bold text-green-600">{opp.roi}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Risk Level</div>
                              <Badge variant="outline" className={
                                opp.risk === 'Low' ? 'text-green-700' : 'text-orange-700'
                              }>
                                {opp.risk}
                              </Badge>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Timeline</div>
                              <div className="font-medium">{opp.timeline}</div>
                            </div>
                          </div>
                        </div>
                        <Button size="sm">View Details</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Recommendations */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-600" />
                Recommended Portfolio Allocation
              </h3>
              <div className="space-y-4">
                <div className="space-y-3">
                  {[
                    { category: 'AI & Machine Learning', allocation: 40, value: '$400K', color: 'bg-blue-600' },
                    { category: 'Healthcare Technology', allocation: 30, value: '$300K', color: 'bg-green-600' },
                    { category: 'FinTech Solutions', allocation: 20, value: '$200K', color: 'bg-purple-600' },
                    { category: 'Clean Energy', allocation: 10, value: '$100K', color: 'bg-emerald-600' }
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{item.category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{item.value}</span>
                          <span className="font-bold">{item.allocation}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${item.color} h-2 rounded-full transition-all`} 
                          style={{ width: `${item.allocation}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <h4 className="font-semibold text-green-900">Strengths</h4>
                    </div>
                    <ul className="text-sm text-green-800 space-y-1">
                      <li>• Diversified across high-growth sectors</li>
                      <li>• Balanced risk-reward profile</li>
                      <li>• Strong market position in AI</li>
                    </ul>
                  </div>

                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="h-4 w-4 text-orange-600" />
                      <h4 className="font-semibold text-orange-900">Considerations</h4>
                    </div>
                    <ul className="text-sm text-orange-800 space-y-1">
                      <li>• Monitor AI regulatory changes</li>
                      <li>• Rebalance quarterly</li>
                      <li>• Consider geographic diversification</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Plan */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                30-Day Action Plan
              </h3>
              <div className="space-y-3">
                {[
                  { week: 'Week 1', action: 'Research and due diligence on AI & ML sector opportunities' },
                  { week: 'Week 2', action: 'Evaluate top 5 investment candidates and request detailed documentation' },
                  { week: 'Week 3', action: 'Negotiate licensing terms and finalize investment strategy' },
                  { week: 'Week 4', action: 'Execute transactions and establish portfolio monitoring systems' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="flex-shrink-0 w-16 text-center">
                      <Badge variant="outline">{item.week}</Badge>
                    </div>
                    <div className="flex-1 text-sm">{item.action}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Footer */}
          <Card className="bg-secondary/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  <p>Report generated: {new Date().toLocaleString()}</p>
                  <p>Next review scheduled: {new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <LineChart className="h-4 w-4 mr-2" />
                    Track Portfolio
                  </Button>
                  <Button>
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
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

export default InvestmentReportModal;