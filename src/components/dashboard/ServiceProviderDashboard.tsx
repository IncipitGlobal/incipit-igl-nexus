import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Users, DollarSign, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ActivityFeed } from './ActivityFeed';

export const ServiceProviderDashboard: React.FC = () => {
  const stats = [
    { name: 'Active Projects', value: '7', icon: Briefcase, change: '2 new this week' },
    { name: 'Total Clients', value: '34', icon: Users, change: '+6 this month' },
    { name: 'Revenue', value: '$28,500', icon: DollarSign, change: '+12% this month' },
    { name: 'Avg Rating', value: '4.8', icon: Star, change: 'From 45 reviews' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Service Provider Dashboard</h2>
          <p className="text-muted-foreground">Manage your IP services and clients</p>
        </div>
        <Button asChild>
          <Link to="/services">
            <Briefcase className="mr-2 h-4 w-4" />
            Manage Services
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
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Your current service engagements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Briefcase className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No active projects</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Service Opportunities</CardTitle>
            <CardDescription>Potential clients seeking services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No opportunities yet</p>
              <Button asChild variant="link" className="mt-2">
                <Link to="/co-creation">View Co-creation Tenders</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <ActivityFeed />
      </div>
    </div>
  );
};
