import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { useTranslation } from 'react-i18next';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
  role?: string;
}

const NotificationCenter: React.FC = () => {
  const { activeRole } = useMultiRoleAuth();
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Mock notifications based on active role
    const roleNotifications: Notification[] = [];

    if (activeRole === 'admin') {
      roleNotifications.push(
        {
          id: '1',
          title: 'New User Registration',
          message: '5 new users registered today',
          type: 'info',
          timestamp: new Date(),
          read: false,
          role: 'admin'
        },
        {
          id: '2',
          title: 'System Update',
          message: 'Platform maintenance scheduled for tonight',
          type: 'warning',
          timestamp: new Date(Date.now() - 3600000),
          read: false,
          role: 'admin'
        }
      );
    } else if (activeRole === 'licensor') {
      roleNotifications.push(
        {
          id: '3',
          title: 'New License Request',
          message: 'You have 3 pending license requests',
          type: 'info',
          timestamp: new Date(),
          read: false,
          role: 'licensor'
        },
        {
          id: '4',
          title: 'Revenue Update',
          message: 'Your monthly revenue increased by 15%',
          type: 'success',
          timestamp: new Date(Date.now() - 7200000),
          read: false,
          role: 'licensor'
        }
      );
    } else if (activeRole === 'licensee') {
      roleNotifications.push(
        {
          id: '5',
          title: 'License Approved',
          message: 'Your license request for "Brand XYZ" was approved',
          type: 'success',
          timestamp: new Date(),
          read: false,
          role: 'licensee'
        }
      );
    } else if (activeRole === 'service_provider') {
      roleNotifications.push(
        {
          id: '6',
          title: 'New Project Opportunity',
          message: 'A new co-creation project matches your expertise',
          type: 'info',
          timestamp: new Date(),
          read: false,
          role: 'service_provider'
        }
      );
    } else if (activeRole === 'factory') {
      roleNotifications.push(
        {
          id: '7',
          title: 'Production Order',
          message: 'New production order received',
          type: 'info',
          timestamp: new Date(),
          read: false,
          role: 'factory'
        }
      );
    }

    setNotifications(roleNotifications);
    setUnreadCount(roleNotifications.filter(n => !n.read).length);
  }, [activeRole]);

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-blue-600';
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="text-foreground relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs"
              variant="destructive"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notifications</span>
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={markAllAsRead}
              className="h-6 text-xs"
            >
              Mark all read
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground text-sm">
            No notifications
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                className="flex-col items-start p-3 cursor-pointer"
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start justify-between w-full">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold text-sm ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                        {notification.title}
                      </span>
                      {!notification.read && (
                        <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                      )}
                    </div>
                    <p className={`text-xs mt-1 ${notification.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {notification.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationCenter;
