import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building2, FileText, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { RoleSwitcher } from './RoleSwitcher';
import { AnalyticsWidget } from './AnalyticsWidget';
import { useTranslation } from 'react-i18next';

export const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  
  const stats = [
    { name: t('dashboard.admin.totalUsers'), value: '1,234', icon: Users, change: '+12%', trend: 'up' },
    { name: t('dashboard.admin.organizations'), value: '156', icon: Building2, change: '+8%', trend: 'up' },
    { name: t('dashboard.admin.ipAssets'), value: '2,456', icon: FileText, change: '+15%', trend: 'up' },
    { name: t('dashboard.admin.activeLicenses'), value: '789', icon: Shield, change: '+5%', trend: 'up' },
  ];

  const recentActivities = [
    { user: 'John Doe', action: 'registered as Licensor', time: '2 hours ago' },
    { user: 'Jane Smith', action: 'created IP asset', time: '4 hours ago' },
    { user: 'Acme Corp', action: 'signed license agreement', time: '6 hours ago' },
  ];

  const userGrowthData = [
    { name: 'Jan', value: 850 },
    { name: 'Feb', value: 920 },
    { name: 'Mar', value: 1050 },
    { name: 'Apr', value: 1150 },
    { name: 'May', value: 1200 },
    { name: 'Jun', value: 1234 },
  ];

  const ipAssetsData = [
    { name: 'Jan', value: 1800 },
    { name: 'Feb', value: 2000 },
    { name: 'Mar', value: 2200 },
    { name: 'Apr', value: 2350 },
    { name: 'May', value: 2400 },
    { name: 'Jun', value: 2456 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <Shield className="h-6 w-6" />
            <span>{t('dashboard.admin.title')}</span>
          </h2>
          <p className="text-muted-foreground">{t('dashboard.admin.subtitle')}</p>
        </div>
        <RoleSwitcher />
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
              <p className="text-xs text-muted-foreground">
                <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                  {stat.change}
                </span>{' '}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsWidget 
          title={t('dashboard.admin.userGrowth')}
          data={userGrowthData}
          color="hsl(var(--primary))"
        />
        <AnalyticsWidget 
          title={t('dashboard.admin.ipAssetGrowth')}
          data={ipAssetsData}
          color="hsl(var(--chart-3))"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('dashboard.admin.recentActivities')}</CardTitle>
            <CardDescription>{t('dashboard.admin.latestActivities')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div>
                    <p className="text-sm font-medium">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('dashboard.admin.quickActions')}</CardTitle>
            <CardDescription>{t('dashboard.admin.adminTasks')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/admin/users">
                <Users className="mr-2 h-4 w-4" />
                Manage Users
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/admin/organizations">
                <Building2 className="mr-2 h-4 w-4" />
                Manage Organizations
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/admin/settings">
                <Shield className="mr-2 h-4 w-4" />
                System Settings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
