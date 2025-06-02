
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertTriangle, Search, TrendingUp } from 'lucide-react';

interface InfringementMonitorProps {
  certificates: any[];
}

const InfringementMonitor: React.FC<InfringementMonitorProps> = ({ certificates }) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Infringement Monitoring</h2>
        <p className="text-gray-600">Real-time protection for your intellectual property</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Protected IPs</p>
                <p className="text-2xl font-bold text-green-900">{certificates.length}</p>
              </div>
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Active Alerts</p>
                <p className="text-2xl font-bold text-orange-900">2</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Scans Today</p>
                <p className="text-2xl font-bold text-blue-900">47</p>
              </div>
              <Search className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Monitoring Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-500" />
                <div>
                  <h4 className="font-medium text-red-900">Potential Infringement Detected</h4>
                  <p className="text-sm text-red-700">Logo Design Copyright - Similar design found on marketplace</p>
                </div>
              </div>
              <Badge className="bg-red-100 text-red-800">High Risk</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center space-x-3">
                <Search className="h-5 w-5 text-yellow-500" />
                <div>
                  <h4 className="font-medium text-yellow-900">Monitoring Active</h4>
                  <p className="text-sm text-yellow-700">Brand Trademark - Continuous monitoring across platforms</p>
                </div>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800">Monitoring</Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <div>
                  <h4 className="font-medium text-green-900">All Clear</h4>
                  <p className="text-sm text-green-700">Mobile App UI Design - No issues detected in latest scan</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800">Protected</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfringementMonitor;
