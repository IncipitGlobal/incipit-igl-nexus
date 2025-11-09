import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { useTranslation } from 'react-i18next';
import {
  FileText,
  DollarSign,
  Users,
  Shield,
  TrendingUp,
  Bell,
  CheckCircle2,
  AlertCircle,
  Clock,
  Package
} from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'success' | 'warning' | 'info' | 'pending';
  icon: React.ReactNode;
  title: string;
  description: string;
  timestamp: string;
  role?: string;
}

export const ActivityFeed: React.FC = () => {
  const { activeRole } = useMultiRoleAuth();
  const { t } = useTranslation();

  // Mock activity data based on role
  const getActivitiesByRole = (): ActivityItem[] => {
    const baseActivities: Record<string, ActivityItem[]> = {
      licensor: [
        {
          id: '1',
          type: 'success',
          icon: <DollarSign className="h-4 w-4" />,
          title: 'License Agreement Signed',
          description: 'New licensing deal with Fashion Brand XYZ completed',
          timestamp: '2 hours ago'
        },
        {
          id: '2',
          type: 'info',
          icon: <TrendingUp className="h-4 w-4" />,
          title: 'Portfolio Analytics Updated',
          description: 'Your IP portfolio value increased by 12%',
          timestamp: '5 hours ago'
        },
        {
          id: '3',
          type: 'pending',
          icon: <FileText className="h-4 w-4" />,
          title: 'Pending Agreement Review',
          description: 'Review and approve licensing terms for new partner',
          timestamp: '1 day ago'
        },
        {
          id: '4',
          type: 'success',
          icon: <CheckCircle2 className="h-4 w-4" />,
          title: 'IP Registration Approved',
          description: 'Your new trademark has been successfully registered',
          timestamp: '2 days ago'
        }
      ],
      licensee: [
        {
          id: '1',
          type: 'success',
          icon: <CheckCircle2 className="h-4 w-4" />,
          title: 'License Activated',
          description: 'Your license for Brand ABC is now active',
          timestamp: '1 hour ago'
        },
        {
          id: '2',
          type: 'warning',
          icon: <AlertCircle className="h-4 w-4" />,
          title: 'Payment Reminder',
          description: 'Royalty payment due in 3 days',
          timestamp: '4 hours ago'
        },
        {
          id: '3',
          type: 'info',
          icon: <Package className="h-4 w-4" />,
          title: 'New Product Launch',
          description: 'Your licensed product line is ready for market',
          timestamp: '1 day ago'
        },
        {
          id: '4',
          type: 'pending',
          icon: <Clock className="h-4 w-4" />,
          title: 'Compliance Check Pending',
          description: 'Quarterly compliance review scheduled',
          timestamp: '2 days ago'
        }
      ],
      factory: [
        {
          id: '1',
          type: 'success',
          icon: <Package className="h-4 w-4" />,
          title: 'Production Order Completed',
          description: '10,000 units manufactured and ready for shipping',
          timestamp: '3 hours ago'
        },
        {
          id: '2',
          type: 'info',
          icon: <FileText className="h-4 w-4" />,
          title: 'New Manufacturing Request',
          description: 'Review production specs for licensed product',
          timestamp: '6 hours ago'
        },
        {
          id: '3',
          type: 'success',
          icon: <Shield className="h-4 w-4" />,
          title: 'Quality Certification Updated',
          description: 'ISO 9001 certification renewed',
          timestamp: '1 day ago'
        },
        {
          id: '4',
          type: 'warning',
          icon: <AlertCircle className="h-4 w-4" />,
          title: 'Material Stock Low',
          description: 'Reorder materials for upcoming production',
          timestamp: '1 day ago'
        }
      ],
      service_provider: [
        {
          id: '1',
          type: 'success',
          icon: <CheckCircle2 className="h-4 w-4" />,
          title: 'Service Request Completed',
          description: 'IP valuation report delivered to client',
          timestamp: '2 hours ago'
        },
        {
          id: '2',
          type: 'pending',
          icon: <Clock className="h-4 w-4" />,
          title: 'New Client Inquiry',
          description: 'Potential client requesting trademark services',
          timestamp: '5 hours ago'
        },
        {
          id: '3',
          type: 'info',
          icon: <Users className="h-4 w-4" />,
          title: 'Client Meeting Scheduled',
          description: 'Review session with Brand Corp tomorrow',
          timestamp: '1 day ago'
        },
        {
          id: '4',
          type: 'success',
          icon: <DollarSign className="h-4 w-4" />,
          title: 'Payment Received',
          description: 'Invoice #1234 paid in full',
          timestamp: '2 days ago'
        }
      ],
      admin: [
        {
          id: '1',
          type: 'warning',
          icon: <AlertCircle className="h-4 w-4" />,
          title: 'System Alert',
          description: '3 user accounts pending verification',
          timestamp: '1 hour ago'
        },
        {
          id: '2',
          type: 'info',
          icon: <Users className="h-4 w-4" />,
          title: 'New User Registrations',
          description: '24 new users joined in the last 24 hours',
          timestamp: '3 hours ago'
        },
        {
          id: '3',
          type: 'success',
          icon: <Shield className="h-4 w-4" />,
          title: 'Security Update Applied',
          description: 'Platform security patches installed',
          timestamp: '1 day ago'
        },
        {
          id: '4',
          type: 'info',
          icon: <TrendingUp className="h-4 w-4" />,
          title: 'Platform Analytics',
          description: 'Monthly report: 15% growth in transactions',
          timestamp: '2 days ago'
        }
      ],
      consumer: [
        {
          id: '1',
          type: 'success',
          icon: <CheckCircle2 className="h-4 w-4" />,
          title: 'Purchase Confirmed',
          description: 'Your order has been successfully processed',
          timestamp: '1 hour ago'
        },
        {
          id: '2',
          type: 'info',
          icon: <Bell className="h-4 w-4" />,
          title: 'New Products Available',
          description: 'Check out the latest licensed merchandise',
          timestamp: '4 hours ago'
        },
        {
          id: '3',
          type: 'success',
          icon: <DollarSign className="h-4 w-4" />,
          title: 'IGL Tokens Earned',
          description: 'You earned 50 IGL tokens from your purchase',
          timestamp: '1 day ago'
        }
      ],
      professional: [
        {
          id: '1',
          type: 'info',
          icon: <FileText className="h-4 w-4" />,
          title: 'New IP Opportunity',
          description: 'Potential licensing deal matching your interests',
          timestamp: '2 hours ago'
        },
        {
          id: '2',
          type: 'success',
          icon: <TrendingUp className="h-4 w-4" />,
          title: 'Portfolio Performance',
          description: 'Your IP investments gained 8% this month',
          timestamp: '1 day ago'
        },
        {
          id: '3',
          type: 'pending',
          icon: <Clock className="h-4 w-4" />,
          title: 'Contract Review Needed',
          description: 'Review licensing agreement for approval',
          timestamp: '1 day ago'
        }
      ]
    };

    return baseActivities[activeRole || 'consumer'] || baseActivities.consumer;
  };

  const activities = getActivitiesByRole();

  const getTypeColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'success':
        return 'text-green-600 bg-green-50 dark:bg-green-950';
      case 'warning':
        return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950';
      case 'info':
        return 'text-blue-600 bg-blue-50 dark:bg-blue-950';
      case 'pending':
        return 'text-orange-600 bg-orange-50 dark:bg-orange-950';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-950';
    }
  };

  const getTypeBadge = (type: ActivityItem['type']) => {
    const labels = {
      success: 'Completed',
      warning: 'Action Required',
      info: 'Update',
      pending: 'Pending'
    };
    return labels[type];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          {t('dashboard.activityFeed') || 'Activity Feed'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex gap-4 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div className={`rounded-full p-2 ${getTypeColor(activity.type)} flex-shrink-0`}>
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-sm text-foreground">
                      {activity.title}
                    </h4>
                    <Badge variant="secondary" className="flex-shrink-0 text-xs">
                      {getTypeBadge(activity.type)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {activity.description}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {activity.timestamp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
