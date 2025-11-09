import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, ShoppingBag, FileCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ActivityFeed } from './ActivityFeed';

export const LicenseeDashboard: React.FC = () => {
  const stats = [
    { name: 'Active Licenses', value: '5', icon: FileCheck, change: '+1 this month' },
    { name: 'IP Bookmarks', value: '23', icon: ShoppingBag, change: '8 new' },
    { name: 'Searches', value: '47', icon: Search, change: 'This week' },
    { name: 'Opportunities', value: '12', icon: TrendingUp, change: '5 new matches' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Licensee Dashboard</h2>
          <p className="text-muted-foreground">Discover and license IP for your business</p>
        </div>
        <Button asChild>
          <Link to="/ip-registry">
            <Search className="mr-2 h-4 w-4" />
            Browse IP Registry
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recommended IP</CardTitle>
            <CardDescription>IP assets matching your interests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Search className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No recommendations yet</p>
              <Button asChild variant="link" className="mt-2">
                <Link to="/ip-registry">Explore IP Registry</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Licenses</CardTitle>
            <CardDescription>Your active licensing agreements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <FileCheck className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No active licenses</p>
            </div>
          </CardContent>
        </Card>

        <ActivityFeed />
      </div>
    </div>
  );
};
