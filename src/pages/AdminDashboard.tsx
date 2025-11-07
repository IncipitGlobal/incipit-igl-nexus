import React from 'react';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  Building2, 
  Coins, 
  TrendingUp, 
  Shield, 
  Settings,
  Activity,
  AlertTriangle,
  DollarSign,
  Database
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const { profile } = useMultiRoleAuth();

  // Mock data - replace with real API calls
  const systemStats = {
    totalUsers: 12847,
    activeUsers: 8932,
    totalOrganizations: 1456,
    totalStaked: 5670000,
    monthlyRewards: 45000,
    pendingVerifications: 23,
    systemAlerts: 3,
    revenue: 1250000
  };

  const recentActivity = [
    { type: 'user_signup', description: 'New user registered: john@example.com', time: '2 min ago', severity: 'info' },
    { type: 'security_alert', description: 'Multiple failed login attempts detected', time: '15 min ago', severity: 'warning' },
    { type: 'staking_pool', description: 'New staking pool created: High Yield Pool', time: '1 hour ago', severity: 'success' },
    { type: 'system_error', description: 'Database connection timeout in region EU-West', time: '2 hours ago', severity: 'error' },
    { type: 'organization', description: 'Organization verified: TechCorp Inc.', time: '3 hours ago', severity: 'success' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'destructive';
      case 'warning': return 'secondary';
      case 'success': return 'default';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-lg text-gray-600 mt-2">
                Welcome back, {profile?.first_name} {profile?.last_name}
              </p>
            </div>
            <Badge variant="secondary" className="px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Administrator
            </Badge>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {systemStats.activeUsers.toLocaleString()} active this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Organizations</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{systemStats.totalOrganizations.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
              <Coins className="h-4 w-4 text-muted-foregrounds" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${systemStats.totalStaked.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                ${systemStats.monthlyRewards.toLocaleString()} in rewards this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${systemStats.revenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +18% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="organizations">Organizations</TabsTrigger>
            <TabsTrigger value="staking">Staking</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Link to="/admin/users">
                      <Button variant="outline" className="w-full">
                        <Users className="w-4 h-4 mr-2" />
                        Manage Users
                      </Button>
                    </Link>
                    <Link to="/admin/organizations">
                      <Button variant="outline" className="w-full">
                        <Building2 className="w-4 h-4 mr-2" />
                        Organizations
                      </Button>
                    </Link>
                    <Link to="/admin/staking">
                      <Button variant="outline" className="w-full">
                        <Coins className="w-4 h-4 mr-2" />
                        Staking Pools
                      </Button>
                    </Link>
                    <Link to="/admin/system">
                      <Button variant="outline" className="w-full">
                        <Database className="w-4 h-4 mr-2" />
                        System Health
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest system events and alerts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <Badge variant={getSeverityColor(activity.severity) as any} className="mt-1">
                          <Activity className="w-3 h-3" />
                        </Badge>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.description}
                          </p>
                          <p className="text-xs text-gray-500">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System Alerts */}
            {systemStats.systemAlerts > 0 && (
              <Card className="border-yellow-200 bg-yellow-50">
                <CardHeader>
                  <CardTitle className="text-yellow-800">
                    <AlertTriangle className="w-5 h-5 inline mr-2" />
                    System Alerts ({systemStats.systemAlerts})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-yellow-700">
                      • Database performance degradation in EU region
                    </p>
                    <p className="text-sm text-yellow-700">
                      • High memory usage on staking calculation servers
                    </p>
                    <p className="text-sm text-yellow-700">
                      • Pending security updates require maintenance window
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="mt-4">
                    View All Alerts
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage user accounts, roles, and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Advanced user management interface</p>
                  <Link to="/admin/users">
                    <Button>Open User Management</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="organizations">
            <Card>
              <CardHeader>
                <CardTitle>Organization Management</CardTitle>
                <CardDescription>Manage organizations, memberships, and invitations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Organization and team management tools</p>
                  <Link to="/admin/organizations">
                    <Button>Open Organization Management</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="staking">
            <Card>
              <CardHeader>
                <CardTitle>Staking Management</CardTitle>
                <CardDescription>Manage staking pools, rewards, and user stakes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Coins className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Comprehensive staking administration</p>
                  <Link to="/admin/staking">
                    <Button>Open Staking Management</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="system">
            <Card>
              <CardHeader>
                <CardTitle>System Administration</CardTitle>
                <CardDescription>Monitor system health, performance, and security</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Database className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">System monitoring and administration tools</p>
                  <Link to="/admin/system">
                    <Button>Open System Management</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Platform Settings</CardTitle>
                <CardDescription>Configure platform-wide settings and preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Platform configuration and settings</p>
                  <Link to="/admin/settings">
                    <Button>Open Settings</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;