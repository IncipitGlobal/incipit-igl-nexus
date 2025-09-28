import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from '@/hooks/use-toast';
import {
  Server,
  Database,
  Activity,
  HardDrive,
  Cpu,
  MemoryStick,
  Network,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Upload,
  Users,
  FileText,
  Shield,
  Zap
} from 'lucide-react';

interface SystemMetrics {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  uptime: string;
  activeUsers: number;
  totalRequests: number;
  errorRate: number;
}

interface DatabaseStats {
  totalTables: number;
  totalRows: number;
  size: string;
  connections: number;
  backupStatus: 'success' | 'pending' | 'failed';
  lastBackup: string;
}

export const AdminSystem: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpu: 45,
    memory: 62,
    disk: 78,
    network: 23,
    uptime: '15 days, 4 hours',
    activeUsers: 1247,
    totalRequests: 89423,
    errorRate: 0.02
  });

  const [dbStats, setDbStats] = useState<DatabaseStats>({
    totalTables: 12,
    totalRows: 45923,
    size: '2.4 GB',
    connections: 8,
    backupStatus: 'success',
    lastBackup: '2 hours ago'
  });

  useEffect(() => {
    // Simulate real-time metrics updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        cpu: Math.max(0, Math.min(100, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(0, Math.min(100, prev.memory + (Math.random() - 0.5) * 5)),
        network: Math.max(0, Math.min(100, prev.network + (Math.random() - 0.5) * 15)),
        activeUsers: prev.activeUsers + Math.floor((Math.random() - 0.5) * 20),
        totalRequests: prev.totalRequests + Math.floor(Math.random() * 10)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleBackupDatabase = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setDbStats(prev => ({
        ...prev,
        backupStatus: 'success',
        lastBackup: 'Just now'
      }));
      toast({
        title: "Backup Completed",
        description: "Database backup has been created successfully.",
      });
    } catch (error) {
      toast({
        title: "Backup Failed",
        description: "Failed to create database backup.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (value: number, thresholds = { warning: 70, critical: 90 }) => {
    if (value >= thresholds.critical) return 'text-red-600';
    if (value >= thresholds.warning) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge className="bg-green-100 text-green-800">Success</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Monitor</h1>
          <p className="text-gray-600 mt-2">Monitor system performance and health</p>
        </div>
        <div className="flex space-x-2">
          <Badge variant="outline" className="px-4 py-2">
            <Activity className="w-4 h-4 mr-2" />
            Live Monitoring
          </Badge>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* System Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">CPU Usage</p>
                <p className={`text-2xl font-bold ${getStatusColor(metrics.cpu)}`}>
                  {metrics.cpu.toFixed(1)}%
                </p>
              </div>
              <Cpu className="w-8 h-8 text-blue-500" />
            </div>
            <Progress value={metrics.cpu} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Memory</p>
                <p className={`text-2xl font-bold ${getStatusColor(metrics.memory)}`}>
                  {metrics.memory.toFixed(1)}%
                </p>
              </div>
              <MemoryStick className="w-8 h-8 text-green-500" />
            </div>
            <Progress value={metrics.memory} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Disk Usage</p>
                <p className={`text-2xl font-bold ${getStatusColor(metrics.disk)}`}>
                  {metrics.disk}%
                </p>
              </div>
              <HardDrive className="w-8 h-8 text-purple-500" />
            </div>
            <Progress value={metrics.disk} className="mt-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Network I/O</p>
                <p className={`text-2xl font-bold ${getStatusColor(metrics.network, { warning: 80, critical: 95 })}`}>
                  {metrics.network.toFixed(1)}%
                </p>
              </div>
              <Network className="w-8 h-8 text-orange-500" />
            </div>
            <Progress value={metrics.network} className="mt-3" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Server className="w-5 h-5 mr-2" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">System Uptime</span>
                  <span className="text-sm text-gray-600">{metrics.uptime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active Users</span>
                  <span className="text-sm text-gray-600">{metrics.activeUsers.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Requests</span>
                  <span className="text-sm text-gray-600">{metrics.totalRequests.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Error Rate</span>
                  <span className="text-sm text-gray-600">{(metrics.errorRate * 100).toFixed(2)}%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Security Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">SSL Certificate</span>
                  <Badge className="bg-green-100 text-green-800">Valid</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Firewall Status</span>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Last Security Scan</span>
                  <span className="text-sm text-gray-600">2 hours ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Failed Login Attempts</span>
                  <span className="text-sm text-gray-600">3 (last 24h)</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              All systems are operating normally. No critical issues detected.
            </AlertDescription>
          </Alert>
        </TabsContent>

        <TabsContent value="database" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="w-5 h-5 mr-2" />
                  Database Statistics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Tables</span>
                  <span className="text-sm text-gray-600">{dbStats.totalTables}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Rows</span>
                  <span className="text-sm text-gray-600">{dbStats.totalRows.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Database Size</span>
                  <span className="text-sm text-gray-600">{dbStats.size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Active Connections</span>
                  <span className="text-sm text-gray-600">{dbStats.connections}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Download className="w-5 h-5 mr-2" />
                  Backup Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Backup Status</span>
                  {getStatusBadge(dbStats.backupStatus)}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Last Backup</span>
                  <span className="text-sm text-gray-600">{dbStats.lastBackup}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Backup Schedule</span>
                  <span className="text-sm text-gray-600">Daily at 2:00 AM</span>
                </div>
                <div className="pt-2">
                  <Button 
                    onClick={handleBackupDatabase} 
                    disabled={loading}
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {loading ? 'Creating Backup...' : 'Create Backup Now'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Performance Metrics
              </CardTitle>
              <CardDescription>
                Real-time performance monitoring and optimization suggestions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Response Time</span>
                      <span className="text-sm text-gray-600">245ms</span>
                    </div>
                    <Progress value={25} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium">Query Performance</span>
                      <span className="text-sm text-gray-600">Good</span>
                    </div>
                    <Progress value={80} />
                  </div>
                </div>
                
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Consider optimizing database queries for the certificates table. Average query time: 1.2s
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                System Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 font-mono text-sm bg-gray-50 p-4 rounded-lg max-h-64 overflow-y-auto">
                <div className="text-green-600">[2024-01-15 14:30:25] INFO: Database backup completed successfully</div>
                <div className="text-blue-600">[2024-01-15 14:28:12] INFO: User authentication successful for admin@igl.com</div>
                <div className="text-yellow-600">[2024-01-15 14:25:45] WARN: High memory usage detected (78%)</div>
                <div className="text-green-600">[2024-01-15 14:22:33] INFO: Certificate request approved for IP #12345</div>
                <div className="text-blue-600">[2024-01-15 14:20:18] INFO: System health check completed</div>
                <div className="text-red-600">[2024-01-15 14:18:09] ERROR: Failed login attempt from IP 192.168.1.100</div>
                <div className="text-green-600">[2024-01-15 14:15:42] INFO: Email notification sent successfully</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSystem;