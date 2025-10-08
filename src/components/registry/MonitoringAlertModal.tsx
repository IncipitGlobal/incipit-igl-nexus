import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  AlertTriangle, 
  Clock,
  Eye,
  TrendingUp,
  CheckCircle,
  XCircle,
  ArrowRight,
  Calendar,
  User,
  FileText
} from 'lucide-react';

interface MonitoringAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  alertType: 'all' | 'high' | 'active';
}

const MonitoringAlertModal: React.FC<MonitoringAlertModalProps> = ({
  isOpen,
  onClose,
  alertType
}) => {
  const allAlerts = [
    {
      id: 1,
      type: 'infringement',
      severity: 'high',
      title: 'Potential Patent Infringement Detected',
      description: 'Similar technology found in competitor filing US11234567. Our AI analysis detected 87% similarity in core technical claims.',
      ip: 'AI-Powered Medical Diagnostics Patent',
      ipId: 'IP-2024-0891',
      date: '2 hours ago',
      status: 'active',
      actionRequired: true,
      details: {
        competitor: 'MedTech Solutions Inc.',
        filingDate: '2024-11-15',
        jurisdiction: 'United States',
        similarityScore: 87,
        affectedClaims: ['Claim 1', 'Claim 3', 'Claim 7']
      }
    },
    {
      id: 2,
      type: 'renewal',
      severity: 'medium',
      title: 'Patent Renewal Due',
      description: 'European Patent EP2345678 renewal fee must be paid within 30 days to maintain protection.',
      ip: 'Blockchain Security Protocol',
      ipId: 'IP-2021-0543',
      date: '1 day ago',
      status: 'pending',
      actionRequired: true,
      details: {
        renewalDate: '2024-12-20',
        jurisdiction: 'European Union',
        fee: '€5,200',
        officialRef: 'EP2345678'
      }
    },
    {
      id: 3,
      type: 'competitor',
      severity: 'low',
      title: 'Competitor Activity Detected',
      description: 'TechCorp filed 3 new patents in IoT connectivity space. Market intelligence suggests potential overlap.',
      ip: 'IoT Connectivity Framework',
      ipId: 'IP-2023-0234',
      date: '3 days ago',
      status: 'monitored',
      actionRequired: false,
      details: {
        competitor: 'TechCorp Industries',
        filings: 3,
        category: 'IoT & Connectivity',
        threatLevel: 'Low'
      }
    },
    {
      id: 4,
      type: 'valuation',
      severity: 'medium',
      title: 'Market Value Increase',
      description: 'IP value increased 15% based on recent market trends and licensing deals in renewable energy sector.',
      ip: 'Renewable Energy Storage System',
      ipId: 'IP-2022-0789',
      date: '1 week ago',
      status: 'positive',
      actionRequired: false,
      details: {
        previousValue: '$1.83M',
        currentValue: '$2.10M',
        change: '+15%',
        marketTrend: 'Bullish'
      }
    },
    {
      id: 5,
      type: 'maintenance',
      severity: 'medium',
      title: 'Trademark Maintenance Filing Due',
      description: 'Declaration of Use required for trademark TM-2019-0445 between 5th and 6th anniversary.',
      ip: 'EcoTech Brand Trademark',
      ipId: 'TM-2019-0445',
      date: '2 weeks ago',
      status: 'pending',
      actionRequired: true,
      details: {
        deadline: '2025-01-15',
        jurisdiction: 'United States',
        documentType: 'Section 8 Declaration',
        fee: '$425'
      }
    }
  ];

  const filteredAlerts = allAlerts.filter(alert => {
    if (alertType === 'high') return alert.severity === 'high';
    if (alertType === 'active') return alert.actionRequired;
    return true;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-700 border-red-300';
      case 'medium': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'infringement': return <AlertTriangle className="h-5 w-5" />;
      case 'renewal': return <Clock className="h-5 w-5" />;
      case 'competitor': return <Eye className="h-5 w-5" />;
      case 'valuation': return <TrendingUp className="h-5 w-5" />;
      case 'maintenance': return <FileText className="h-5 w-5" />;
      default: return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getTitle = () => {
    switch (alertType) {
      case 'high': return 'High Priority Alerts';
      case 'active': return 'Active Issues Requiring Action';
      default: return 'All Monitoring Alerts';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{getTitle()}</span>
            <Badge variant="outline">{filteredAlerts.length} alerts</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {filteredAlerts.map((alert) => (
            <Card key={alert.id} className={`border-l-4 ${getSeverityColor(alert.severity)}`}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                      {getStatusIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                        {alert.actionRequired && (
                          <Badge variant="destructive" className="text-xs">
                            Action Required
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-700 mb-3">{alert.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-600">IP Asset:</span>
                          <p className="font-medium">{alert.ip}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Reference:</span>
                          <p className="font-mono text-xs font-medium">{alert.ipId}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <Badge variant="outline" className="text-xs">
                      {alert.severity.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-gray-500">{alert.date}</span>
                  </div>
                </div>

                {/* Alert Details */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-sm mb-3">Alert Details</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {Object.entries(alert.details).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                        <p className="font-medium">{Array.isArray(value) ? value.join(', ') : value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex space-x-2">
                    {alert.actionRequired && (
                      <Button size="sm" className="bg-red-600 hover:bg-red-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Take Action
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Full Report
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm">
                    <XCircle className="h-4 w-4 mr-2" />
                    Dismiss
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredAlerts.length === 0 && (
            <div className="text-center py-12">
              <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Alerts</h3>
              <p className="text-gray-600">All clear! No {alertType} alerts at this time.</p>
            </div>
          )}

          <div className="flex justify-end pt-4 border-t">
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MonitoringAlertModal;
