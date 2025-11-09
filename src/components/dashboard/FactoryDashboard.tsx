import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, Package, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ActivityFeed } from './ActivityFeed';

export const FactoryDashboard: React.FC = () => {
  const stats = [
    { name: 'Active Orders', value: '15', icon: Package, change: '4 new this week' },
    { name: 'Production Capacity', value: '85%', icon: Factory, change: 'Optimal range' },
    { name: 'Partner Licenses', value: '23', icon: Users, change: '5 active' },
    { name: 'Growth', value: '+24%', icon: TrendingUp, change: 'Quarter over quarter' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Factory Dashboard</h2>
          <p className="text-muted-foreground">Manage production and licensing partnerships</p>
        </div>
        <Button asChild>
          <Link to="/co-creation">
            <Factory className="mr-2 h-4 w-4" />
            Browse Opportunities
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
            <CardTitle>Production Schedule</CardTitle>
            <CardDescription>Current and upcoming orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No scheduled orders</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Partnership Opportunities</CardTitle>
            <CardDescription>Available manufacturing tenders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No opportunities yet</p>
              <Button asChild variant="link" className="mt-2">
                <Link to="/co-creation">Explore Tenders</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <ActivityFeed />
      </div>
    </div>
  );
};
