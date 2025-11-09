import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, TrendingUp, DollarSign, Users, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { RoleSwitcher } from './RoleSwitcher';
import { AnalyticsWidget } from './AnalyticsWidget';
import { ActivityFeed } from './ActivityFeed';
import { useTranslation } from 'react-i18next';

export const LicensorDashboard: React.FC = () => {
  const { t } = useTranslation();
  
  const stats = [
    { name: t('dashboard.licensor.ipAssets'), value: '12', icon: FileText, change: '+2 this month' },
    { name: t('dashboard.licensor.activeLicenses'), value: '8', icon: Users, change: '3 pending' },
    { name: t('dashboard.licensor.revenue'), value: '$45,230', icon: DollarSign, change: '+18% this month' },
    { name: t('dashboard.licensor.performance'), value: '94%', icon: TrendingUp, change: '+5% vs last month' },
  ];

  const revenueData = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 4500 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 5500 },
  ];

  const licenseData = [
    { name: 'Jan', value: 5 },
    { name: 'Feb', value: 7 },
    { name: 'Mar', value: 6 },
    { name: 'Apr', value: 8 },
    { name: 'May', value: 9 },
    { name: 'Jun', value: 8 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{t('dashboard.licensor.title')}</h2>
          <p className="text-muted-foreground">{t('dashboard.licensor.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          <RoleSwitcher />
          <Button asChild>
            <Link to="/create-ip">
              <Plus className="mr-2 h-4 w-4" />
              {t('dashboard.licensor.registerNewIP')}
            </Link>
          </Button>
        </div>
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
        <AnalyticsWidget 
          title={t('dashboard.licensor.revenueOverTime')}
          data={revenueData}
          color="hsl(var(--primary))"
        />
        <AnalyticsWidget 
          title={t('dashboard.licensor.licensesOverTime')}
          data={licenseData}
          color="hsl(var(--chart-2))"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('dashboard.licensor.recentIPAssets')}</CardTitle>
            <CardDescription>{t('dashboard.licensor.latestIP')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <FileText className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>{t('dashboard.licensor.noIPAssets')}</p>
              <Button asChild variant="link" className="mt-2">
                <Link to="/create-ip">{t('dashboard.licensor.registerFirstIP')}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('dashboard.licensor.licenseRequests')}</CardTitle>
            <CardDescription>{t('dashboard.licensor.pendingRequests')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>{t('dashboard.licensor.noPendingRequests')}</p>
            </div>
          </CardContent>
        </Card>

        <ActivityFeed />
      </div>
    </div>
  );
};
