import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, TrendingUp, DollarSign, Users, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const LicensorDashboard: React.FC = () => {
  const stats = [
    { name: 'IP Assets', value: '12', icon: FileText, change: '+2 this month' },
    { name: 'Active Licenses', value: '8', icon: Users, change: '3 pending' },
    { name: 'Revenue', value: '$45,230', icon: DollarSign, change: '+18% this month' },
    { name: 'Performance', value: '94%', icon: TrendingUp, change: '+5% vs last month' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Licensor Dashboard</h2>
          <p className="text-muted-foreground">Manage your IP portfolio and licensing</p>
        </div>
        <Button asChild>
          <Link to="/create-ip">
            <Plus className="mr-2 h-4 w-4" />
            Register New IP
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent IP Assets</CardTitle>
            <CardDescription>Your latest registered intellectual property</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No IP assets yet</p>
              <Button asChild variant="link" className="mt-2">
                <Link to="/create-ip">Register your first IP</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>License Requests</CardTitle>
            <CardDescription>Pending licensing requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No pending requests</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
