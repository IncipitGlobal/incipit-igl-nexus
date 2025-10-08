import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  TrendingUp,
  Calendar,
  DollarSign,
  Globe,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  FileText,
  Bell
} from 'lucide-react';

interface MonitoredIPDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  ipName: string;
}

const MonitoredIPDetailsModal: React.FC<MonitoredIPDetailsModalProps> = ({
  isOpen,
  onClose,
  ipName
}) => {
  const ipDetails = {
    name: ipName,
    id: 'IP-2024-0891',
    registrationDate: '2024-01-15',
    jurisdiction: 'United States, Europe, Asia-Pacific',
    currentValue: '$1.2M',
    lastValuation: '2024-10-01',
    status: 'protected',
    owner: 'MedTech Innovations Inc.',
    category: 'Healthcare Technology',
    type: 'Patent'
  };

  const protectionStatus = {
    overall: 'Active Protection',
    jurisdictions: [
      { region: 'United States', status: 'Active', expires: '2034-01-15', nextAction: 'Renewal in 9.2 years' },
      { region: 'European Union', status: 'Active', expires: '2034-01-15', nextAction: 'Renewal in 9.2 years' },
      { region: 'Asia-Pacific', status: 'Active', expires: '2034-01-15', nextAction: 'Renewal in 9.2 years' }
    ]
  };

  const recentActivity = [
    {
      id: 1,
      type: 'alert',
      title: 'Potential Infringement Detected',
      date: '2024-11-20',
      severity: 'high',
      description: 'Similar technology filing detected'
    },
    {
      id: 2,
      type: 'valuation',
      title: 'Market Value Update',
      date: '2024-10-01',
      severity: 'info',
      description: 'Value increased by 8%'
    },
    {
      id: 3,
      type: 'monitoring',
      title: 'Competitor Analysis Complete',
      date: '2024-09-15',
      severity: 'info',
      description: 'No significant threats identified'
    }
  ];

  const marketMetrics = {
    averageValue: '$980K',
    marketTrend: '+12% YoY',
    totalLicenses: 0,
    activeInquiries: 3,
    competitorActivity: 'Moderate'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'protected': return 'bg-green-100 text-green-800';
      case 'renewal-due': return 'bg-orange-100 text-orange-800';
      case 'at-risk': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Shield className="h-6 w-6 text-blue-600" />
            <span>IP Monitoring Details</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* IP Overview */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{ipDetails.name}</span>
                <Badge className={getStatusColor(ipDetails.status)}>
                  {ipDetails.status.replace('-', ' ').toUpperCase()}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">IP ID:</span>
                  <p className="font-mono font-medium">{ipDetails.id}</p>
                </div>
                <div>
                  <span className="text-gray-600">Type:</span>
                  <p className="font-medium">{ipDetails.type}</p>
                </div>
                <div>
                  <span className="text-gray-600">Owner:</span>
                  <p className="font-medium">{ipDetails.owner}</p>
                </div>
                <div>
                  <span className="text-gray-600">Category:</span>
                  <p className="font-medium">{ipDetails.category}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">{ipDetails.currentValue}</div>
                <div className="text-sm text-gray-600">Current Value</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold">{marketMetrics.marketTrend}</div>
                <div className="text-sm text-gray-600">Market Trend</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold">2</div>
                <div className="text-sm text-gray-600">Active Alerts</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">Protected</div>
                <div className="text-sm text-gray-600">Status</div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Tabs */}
          <Tabs defaultValue="protection" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="protection">Protection Status</TabsTrigger>
              <TabsTrigger value="activity">Recent Activity</TabsTrigger>
              <TabsTrigger value="market">Market Intelligence</TabsTrigger>
            </TabsList>

            <TabsContent value="protection" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Jurisdiction Protection</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {protectionStatus.jurisdictions.map((jurisdiction, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Globe className="h-5 w-5 text-blue-600" />
                          <div>
                            <h4 className="font-medium">{jurisdiction.region}</h4>
                            <p className="text-sm text-gray-600">Expires: {jurisdiction.expires}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800 mb-2">
                            {jurisdiction.status}
                          </Badge>
                          <p className="text-xs text-gray-600">{jurisdiction.nextAction}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Activity Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3 p-3 border-l-2 border-blue-500 pl-4">
                        <div className="flex-shrink-0 mt-1">
                          {activity.type === 'alert' && <AlertTriangle className="h-5 w-5 text-red-600" />}
                          {activity.type === 'valuation' && <TrendingUp className="h-5 w-5 text-green-600" />}
                          {activity.type === 'monitoring' && <Bell className="h-5 w-5 text-blue-600" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium">{activity.title}</h4>
                            <span className="text-xs text-gray-500">{activity.date}</span>
                          </div>
                          <p className="text-sm text-gray-600">{activity.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="market" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Market Intelligence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Average Market Value</div>
                      <div className="text-xl font-bold">{marketMetrics.averageValue}</div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Active Inquiries</div>
                      <div className="text-xl font-bold">{marketMetrics.activeInquiries}</div>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Total Licenses</div>
                      <div className="text-xl font-bold">{marketMetrics.totalLicenses}</div>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Competitor Activity</div>
                      <div className="text-xl font-bold">{marketMetrics.competitorActivity}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Actions */}
          <div className="flex justify-between items-center pt-4 border-t">
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Download Report
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <BarChart3 className="h-4 w-4 mr-2" />
                Generate Analytics
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MonitoredIPDetailsModal;
