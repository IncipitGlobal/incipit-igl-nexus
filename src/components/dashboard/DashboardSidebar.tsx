
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BarChart3, Home, FileText, LayoutDashboard, Settings, Shield, Database, DollarSign, FolderArchive, Store, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger
} from "@/components/ui/sidebar";

const DashboardSidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },
    {
      title: "IP Management",
      icon: Shield,
      href: "/dashboard/ip-management",
    },
    {
      title: "Licensing",
      icon: FileText,
      href: "/dashboard/licensing",
    },
    {
      title: "IP Catalog",
      icon: Database,
      href: "/dashboard/ip-catalog",
    },
    {
      title: "IP Monetization",
      icon: DollarSign,
      href: "/dashboard/ip-monetization", 
    },
    {
      title: "Service Catalog",
      icon: Store,
      href: "/dashboard/service-catalog",
    },
    {
      title: "Compliance",
      icon: Shield,
      href: "/dashboard/compliance",
    },
    {
      title: "Projects",
      icon: FolderArchive,
      href: "/dashboard/projects",
    },
    {
      title: "Accounting",
      icon: BarChart3,
      href: "/dashboard/accounting",
    }
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-center h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-bold gradient-text">
            Incipit
          </span>
        </Link>
        <SidebarTrigger className="ml-auto md:hidden" />
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                  >
                    <Link to={item.href} className="w-full">
                      <item.icon className="size-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4 border-t border-gray-200 dark:border-gray-800">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Settings">
              <Link to="/dashboard/settings">
                <Settings className="size-5" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
