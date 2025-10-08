
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MonitoringAlertModal from './MonitoringAlertModal';
import MonitoredIPDetailsModal from './MonitoredIPDetailsModal';
import { toast } from '@/hooks/use-toast';
import { 
  Shield, 
  AlertTriangle, 
  Clock,
  Bell,
  CheckCircle,
  XCircle,
  Activity,
  Eye,
  Settings,
  Filter,
  Calendar,
  Globe,
  Zap,
  TrendingUp,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

const IPMonitoring: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertModalType, setAlertModalType] = useState<'all' | 'high' | 'active'>('all');
  const [showIPDetailsModal, setShowIPDetailsModal] = useState(false);
  const [selectedIPName, setSelectedIPName] = useState('');

  const monitoringAlerts = [
    {
      id: 1,
      type: 'infringement',
      severity: 'high',
      title: 'Potential Patent Infringement Detected',
      description: 'Similar technology found in competitor filing US11234567',
      ip: 'AI-Powered Medical Diagnostics Patent',
      date: '2 hours ago',
      status: 'active'
    },
    {
      id: 2,
      type: 'renewal',
      severity: 'medium',
      title: 'Patent Renewal Due',
      description: 'European Patent EP2345678 renewal due in 30 days',
      ip: 'Blockchain Security Protocol',
      date: '1 day ago',
      status: 'pending'
    },
    {
      id: 3,
      type: 'competitor',
      severity: 'low',
      title: 'Competitor Activity',
      description: 'New filing by TechCorp in similar category',
      ip: 'IoT Connectivity Framework',
      date: '3 days ago',
      status: 'monitored'
    },
    {
      id: 4,
      type: 'valuation',
      severity: 'medium',
      title: 'Market Value Increase',
      description: 'IP value increased 15% based on market trends',
      ip: 'Renewable Energy Storage System',
      date: '1 week ago',
      status: 'positive'
    }
  ];

  const monitoredIPs = [
    { name: 'AI Medical Diagnostics', status: 'protected', alerts: 2, value: '$1.2M' },
    { name: 'Blockchain Security', status: 'renewal-due', alerts: 1, value: '$890K' },
    { name: 'IoT Framework', status: 'monitored', alerts: 1, value: '$650K' },
    { name: 'Energy Storage', status: 'protected', alerts: 0, value: '$2.1M' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100 border-red-300';
      case 'medium': return 'text-orange-600 bg-orange-100 border-orange-300';
      case 'low': return 'text-blue-600 bg-blue-100 border-blue-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'infringement': return <AlertTriangle className="h-4 w-4" />;
      case 'renewal': return <Clock className="h-4 w-4" />;
      case 'competitor': return <Eye className="h-4 w-4" />;
      case 'valuation': return <TrendingUp className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const handleFilterClick = (filterType: 'all' | 'high' | 'active') => {
    setAlertModalType(filterType);
    setShowAlertModal(true);
  };

  const handleViewIPDetails = (ipName: string) => {
    setSelectedIPName(ipName);
    setShowIPDetailsModal(true);
  };

  const handleRefresh = () => {
    toast({
      title: "Data Refreshed",
      description: "Monitoring data has been updated with the latest information.",
    });
  };

  const handleConfigure = () => {
    toast({
      title: "Configuration",
      description: "Opening monitoring configuration settings...",
    });
  };

  return (
    <>
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-red-100 p-2 rounded-lg mr-3">
              <Shield className="h-6 w-6 text-red-600" />
            </div>
            IP Monitoring Center
          </CardTitle>
          <Badge className="bg-red-100 text-red-800">
            <Activity className="h-3 w-3 mr-1" />
            Real-time
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Comprehensive monitoring of your IP portfolio with intelligent alerts and protection insights
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Filter and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            <Button
              variant={selectedFilter === 'all' ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterClick('all')}
            >
              All Alerts
            </Button>
            <Button
              variant={selectedFilter === 'high' ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterClick('high')}
            >
              High Priority
            </Button>
            <Button
              variant={selectedFilter === 'active' ? "default" : "outline"}
              size="sm"
              onClick={() => handleFilterClick('active')}
            >
              Active Issues
            </Button>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleConfigure}>
              <Settings className="h-4 w-4 mr-2" />
              Configure
            </Button>
          </div>
        </div>

        {/* Monitoring Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">3</div>
              <div className="text-sm text-gray-600">Active Alerts</div>
            </CardContent>
          </Card>
          <Card className="border">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">2</div>
              <div className="text-sm text-gray-600">Renewals Due</div>
            </CardContent>
          </Card>
          <Card className="border">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">15</div>
              <div className="text-sm text-gray-600">Monitored IPs</div>
            </CardContent>
          </Card>
          <Card className="border">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">98.5%</div>
              <div className="text-sm text-gray-600">Protection Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Alerts */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Recent Alerts</h3>
          <div className="space-y-3">
            {monitoringAlerts.map((alert) => (
              <Card key={alert.id} className={`border-l-4 ${getSeverityColor(alert.severity)}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                        {getStatusIcon(alert.type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{alert.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>IP: {alert.ip}</span>
                          <span>{alert.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Monitored IPs Overview */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Monitored IP Portfolio</h3>
          <div className="space-y-3">
            {monitoredIPs.map((ip, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    ip.status === 'protected' ? 'bg-green-500' :
                    ip.status === 'renewal-due' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`}></div>
                  <div>
                    <h4 className="font-medium text-gray-900">{ip.name}</h4>
                    <p className="text-sm text-gray-600">
                      {ip.alerts} active alerts • Value: {ip.value}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">
                    {ip.status.replace('-', ' ').toUpperCase()}
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleViewIPDetails(ip.name)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Protection Insights */}
        <Card className="border-dashed border-red-300 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-5 w-5 text-red-600" />
              <span className="font-medium text-red-900">AI Protection Insights</span>
            </div>
            <div className="space-y-2 text-sm text-red-700">
              <p>• Increased infringement risk detected in AI/ML sector (+15%)</p>
              <p>• 3 competitors filing in similar technology spaces</p>
              <p>• Recommend expanding patent family in EU market</p>
              <p>• Market surveillance suggests licensing opportunity</p>
            </div>
            <Button variant="outline" size="sm" className="mt-3 border-red-300 text-red-700 hover:bg-red-100">
              <AlertCircle className="h-4 w-4 mr-2" />
              Generate Protection Report
            </Button>
          </CardContent>
        </Card>
      </CardContent>
    </Card>

      <MonitoringAlertModal
        isOpen={showAlertModal}
        onClose={() => setShowAlertModal(false)}
        alertType={alertModalType}
      />

      <MonitoredIPDetailsModal
        isOpen={showIPDetailsModal}
        onClose={() => setShowIPDetailsModal(false)}
        ipName={selectedIPName}
      />
    </>
  );
};

export default IPMonitoring;
