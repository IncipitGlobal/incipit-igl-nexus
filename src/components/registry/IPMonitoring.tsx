
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Eye, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Bell,
  Settings,
  Activity,
  Search,
  FileText,
  Globe,
  User,
  Calendar,
  Target,
  Zap,
  TrendingUp
} from 'lucide-react';

const IPMonitoring: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const monitoringAlerts = [
    {
      id: '1',
      type: 'infringement',
      severity: 'high',
      title: 'Potential Patent Infringement Detected',
      description: 'Similar technology found in recent patent application',
      timestamp: '2 hours ago',
      ipAsset: 'Mobile Payment Authentication',
      status: 'requires_action'
    },
    {
      id: '2',
      type: 'expiration',
      severity: 'medium',
      title: 'Patent Renewal Due',
      description: 'Patent US10,123,456 expires in 30 days',
      timestamp: '1 day ago',
      ipAsset: 'Cloud Storage Optimization',
      status: 'pending'
    },
    {
      id: '3',
      type: 'market',
      severity: 'low',
      title: 'Market Activity Increase',
      description: 'High interest in similar IPs in your portfolio',
      timestamp: '3 days ago',
      ipAsset: 'AI Diagnostic Algorithm',
      status: 'monitoring'
    },
    {
      id: '4',
      type: 'competitive',
      severity: 'medium',
      title: 'Competitor Filing Activity',
      description: 'TechCorp filed 3 related patents this month',
      timestamp: '1 week ago',
      ipAsset: 'Blockchain Security Framework',
      status: 'investigating'
    }
  ];

  const monitoringStats = [
    { label: 'Active Monitors', value: '24', icon: Eye, color: 'text-blue-600' },
    { label: 'Alerts Today', value: '7', icon: Bell, color: 'text-orange-600' },
    { label: 'Critical Issues', value: '2', icon: AlertTriangle, color: 'text-red-600' },
    { label: 'Protected Assets', value: '156', icon: Shield, color: 'text-green-600' }
  ];

  const monitoringCategories = [
    { id: 'infringement', label: 'Infringement', count: 5, color: 'bg-red-100 text-red-800' },
    { id: 'expiration', label: 'Renewals', count: 8, color: 'bg-orange-100 text-orange-800' },
    { id: 'market', label: 'Market Trends', count: 12, color: 'bg-blue-100 text-blue-800' },
    { id: 'competitive', label: 'Competitive', count: 6, color: 'bg-purple-100 text-purple-800' }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'requires_action': return 'text-red-700 bg-red-50 border-red-200';
      case 'pending': return 'text-orange-700 bg-orange-50 border-orange-200';
      case 'monitoring': return 'text-blue-700 bg-blue-50 border-blue-200';
      case 'investigating': return 'text-purple-700 bg-purple-50 border-purple-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'infringement': return AlertTriangle;
      case 'expiration': return Clock;
      case 'market': return TrendingUp;
      case 'competitive': return Search;
      default: return Bell;
    }
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-red-100 p-2 rounded-lg mr-3">
              <Shield className="h-6 w-6 text-red-600" />
            </div>
            IP Monitoring
          </CardTitle>
          <Badge className="bg-red-100 text-red-800">
            <Activity className="h-3 w-3 mr-1" />
            Real-time
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Proactive monitoring and alerts for intellectual property protection and compliance
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Monitoring Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {monitoringStats.map((stat, index) => (
            <Card key={index} className="border">
              <CardContent className="p-4 text-center">
                <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Category Filters */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Monitor Categories</h3>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedFilter === 'all' ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter('all')}
            >
              All Alerts
            </Button>
            {monitoringCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedFilter === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(category.id)}
                className="relative"
              >
                {category.label}
                <Badge className={`ml-2 ${category.color} text-xs px-2 py-0.5`}>
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Active Alerts */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Recent Alerts</h3>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Configure
            </Button>
          </div>

          <div className="space-y-3">
            {monitoringAlerts.map((alert) => {
              const TypeIcon = getTypeIcon(alert.type);
              return (
                <Card key={alert.id} className="border hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${getSeverityColor(alert.severity)}`}>
                          <TypeIcon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-1">{alert.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <div className="flex items-center">
                              <FileText className="h-3 w-3 mr-1" />
                              {alert.ipAsset}
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {alert.timestamp}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(alert.status)}>
                          {alert.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </Button>
                        {alert.status === 'requires_action' && (
                          <Button size="sm" className="bg-red-600 hover:bg-red-700">
                            Take Action
                          </Button>
                        )}
                      </div>
                      <Button variant="ghost" size="sm">
                        <Bell className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Monitoring Setup */}
        <Card className="border-dashed border-red-300 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-5 w-5 text-red-600" />
              <span className="font-medium text-red-900">Advanced Monitoring</span>
            </div>
            <p className="text-sm text-red-700 mb-3">
              Set up custom monitoring rules for specific keywords, competitors, or technology areas
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="border-red-300 text-red-700 hover:bg-red-100">
                <Target className="h-4 w-4 mr-2" />
                Add Monitor
              </Button>
              <Button variant="outline" size="sm" className="border-red-300 text-red-700 hover:bg-red-100">
                <Settings className="h-4 w-4 mr-2" />
                Notification Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default IPMonitoring;
