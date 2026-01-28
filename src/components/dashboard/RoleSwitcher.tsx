import React from 'react';
import { useMultiRoleAuth, AppRole } from '@/contexts/MultiRoleAuthContext';
import { useTranslation } from 'react-i18next';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Building2, Factory, Shield, User, Users, ChevronDown } from 'lucide-react';

const roleIcons: Record<string, typeof Shield> = {
  admin: Shield,
  licensor: Building2,
  licensee: Users,
  service_provider: User,
  factory: Factory,
  consumer: User,
  professional: User,
};

export const RoleSwitcher: React.FC = () => {
  const { roles, activeRole, switchRole } = useMultiRoleAuth();
  const { t } = useTranslation();

  if (roles.length <= 1) return null;

  const ActiveIcon = activeRole && roleIcons[activeRole] ? roleIcons[activeRole] : User;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <ActiveIcon className="h-4 w-4" />
          {activeRole ? t(`roles.${activeRole}`) : 'Select Role'}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>{t('dashboard.switchRole')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {roles.map((role) => {
          const Icon = roleIcons[role] || User;
          return (
            <DropdownMenuItem
              key={role}
              onClick={() => switchRole(role)}
              className={activeRole === role ? 'bg-accent' : ''}
            >
              <Icon className="mr-2 h-4 w-4" />
              {t(`roles.${role}`)}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
