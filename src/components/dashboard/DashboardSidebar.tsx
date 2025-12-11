import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  LayoutGrid,
  Shield,
  Search,
  Globe,
  Brain,
  Briefcase,
  Zap,
  BookOpen,
  FileText,
  DollarSign,
  TrendingUp,
  Store,
  ShieldCheck,
  FolderKanban,
  Calculator,
  User,
  Settings,
  ChevronDown,
  LogOut
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarHeader,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMultiRoleAuth } from "@/contexts/MultiRoleAuthContext";
import { cn } from "@/lib/utils";

const DashboardSidebar = () => {
  const location = useLocation();
  const { user, signOut } = useMultiRoleAuth();

  const isActiveLink = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  const menuItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutGrid,
      isActive: location.pathname === "/dashboard"
    },
    {
      title: "IP Assets",
      url: "/dashboard/ip-assets",
      icon: Shield,
      isActive: isActiveLink("/dashboard/ip-assets"),
      badge: "New"
    },
    {
      title: "IP Catalog",
      url: "/dashboard/ip-catalog",
      icon: Search,
      isActive: isActiveLink("/dashboard/ip-catalog")
    },
    {
      title: "Global IP Registry",
      url: "/dashboard/global-ip-registry",
      icon: Globe,
      isActive: isActiveLink("/dashboard/global-ip-registry")
    },
    {
      title: "IP Registry AI",
      url: "/dashboard/ip-registry",
      icon: Brain,
      isActive: isActiveLink("/dashboard/ip-registry")
    },
    {
      title: "Services",
      url: "/dashboard/services",
      icon: Briefcase,
      isActive: isActiveLink("/dashboard/services"),
      badge: "New"
    },
    {
      title: "Co-Creation",
      url: "/dashboard/co-creation",
      icon: Zap,
      isActive: isActiveLink("/dashboard/co-creation"),
      badge: "New"
    },
    {
      title: "Knowledge Base",
      url: "/dashboard/knowledge-base",
      icon: BookOpen,
      isActive: isActiveLink("/dashboard/knowledge-base"),
      badge: "New"
    },
    {
      title: "Licensing",
      url: "/dashboard/licensing",
      icon: FileText,
      isActive: isActiveLink("/dashboard/licensing"),
      subItems: [
        { title: "Overview", url: "/dashboard/licensing" },
        { title: "Agreement Repository", url: "/dashboard/licensing/agreements" },
        { title: "Agreement Editor", url: "/dashboard/licensing/editor" },
        { title: "Contract Editor", url: "/dashboard/licensing/contract-editor" },
        { title: "Agreement Templates", url: "/dashboard/licensing/templates" },
        { title: "Agreement Builder", url: "/dashboard/licensing/builder" },
        { title: "Contract Repository", url: "/dashboard/licensing/contracts" }
      ]
    },
    {
      title: "RoyalFin",
      url: "/dashboard/royalfin",
      icon: FileText,
      isActive: isActiveLink("/dashboard/royalfin"),
      subItems: [
        { title: "Overview", url: "/dashboard/royalfin" },
        { title: "Financial Dashboard", url: "/dashboard/royalfin/financial" },
        { title: "Payment Management", url: "/dashboard/royalfin/payments" },
        { title: "Analytics & Insights", url: "/dashboard/royalfin/analytics" },
        { title: "Report Generator", url: "/dashboard/royalfin/reports" },
        { title: "Invoice Generator", url: "/dashboard/royalfin/invoices" },
        { title: "Proposal Generator", url: "/dashboard/royalfin/proposals" },
        { title: "Royalty Builder", url: "/dashboard/royalfin/royalty-builder" }
      ]
    },
    {
      title: "IP Yield Hub",
      url: "/dashboard/ip-yield-hub",
      icon: FileText,
      isActive: isActiveLink("/dashboard/ip-yield-hub"),
      subItems: [
        { title: "Marketplace", url: "/dashboard/ip-yield-hub/marketplace" },
        { title: "Prism", url: "/dashboard/ip-yield-hub/prism" },
        { title: "IPX", url: "/dashboard/ip-yield-hub/ipx" }
      ]
    },
    {
      title: "IP Monetization",
      url: "/dashboard/ip-monetization",
      icon: DollarSign,
      isActive: isActiveLink("/dashboard/ip-monetization")
    },
    {
      title: "Service Catalog",
      url: "/dashboard/service-catalog",
      icon: Store,
      isActive: isActiveLink("/dashboard/service-catalog")
    },
    {
      title: "Compliance",
      url: "/dashboard/compliance",
      icon: ShieldCheck,
      isActive: isActiveLink("/dashboard/compliance")
    },
    {
      title: "Projects",
      url: "/dashboard/projects",
      icon: FolderKanban,
      isActive: isActiveLink("/dashboard/projects")
    },
    {
      title: "Accounting",
      url: "/dashboard/accounting",
      icon: Calculator,
      isActive: isActiveLink("/dashboard/accounting")
    }
  ];

  const footerItems = [
    {
      title: "Profile",
      url: "/dashboard/profile",
      icon: User,
      isActive: isActiveLink("/dashboard/profile")
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
      isActive: isActiveLink("/dashboard/settings")
    }
  ];

  return (
    <Sidebar 
      variant="inset" 
      collapsible="icon" 
      className="border-r border-igl-purple/10 bg-gradient-to-b from-white to-igl-gray-light/30 transition-all duration-300 ease-in-out"
    >
      <SidebarHeader className="p-4 border-b border-igl-purple/10 group-data-[collapsible=icon]:p-2">
        <div className="flex items-center space-x-3 group-data-[collapsible=icon]:justify-center">
          <div className="w-10 h-10 bg-gradient-to-br from-igl-purple to-igl-blue rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-igl-purple/20">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-bold text-lg text-igl-purple">Incipit Global</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 overflow-y-auto">
        <SidebarMenu className="space-y-1">
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              {item.subItems ? (
                <Collapsible defaultOpen={item.isActive} className="group-data-[collapsible=icon]:hidden">
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                        item.isActive
                          ? "bg-gradient-to-r from-igl-purple/10 to-igl-blue/5 text-igl-purple-dark border border-igl-purple/20"
                          : "text-igl-gray hover:bg-igl-purple/5 hover:text-igl-purple-dark"
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className={cn("h-5 w-5", item.isActive ? "text-igl-purple" : "text-igl-gray")} />
                        <span>{item.title}</span>
                      </div>
                      <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub className="ml-6 mt-1 space-y-1 border-l-2 border-igl-purple/10 pl-4">
                      {item.subItems.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton asChild>
                            <Link 
                              to={subItem.url}
                              className={cn(
                                "block px-3 py-2 text-sm rounded-lg transition-all duration-200",
                                isActiveLink(subItem.url) 
                                  ? "text-igl-purple font-medium bg-igl-purple/5" 
                                  : "text-igl-gray hover:text-igl-purple-dark hover:bg-igl-purple/5"
                              )}
                            >
                              {subItem.title}
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                <SidebarMenuButton asChild isActive={item.isActive} tooltip={item.title}>
                  <Link 
                    to={item.url}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                      item.isActive
                        ? "bg-gradient-to-r from-igl-purple to-igl-blue text-white shadow-lg shadow-igl-purple/20"
                        : "text-igl-gray hover:bg-igl-purple/5 hover:text-igl-purple-dark"
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className={cn("h-5 w-5", item.isActive ? "text-white" : "text-igl-gray")} />
                      <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                    </div>
                    {item.badge && (
                      <Badge className="bg-gradient-to-r from-igl-purple to-pink-500 text-white text-[10px] px-2 py-0.5 rounded-full font-medium group-data-[collapsible=icon]:hidden">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-igl-purple/10 group-data-[collapsible=icon]:p-2">
        <SidebarMenu className="space-y-1 mb-3">
          {footerItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild isActive={item.isActive} tooltip={item.title}>
                <Link 
                  to={item.url}
                  className={cn(
                    "flex items-center space-x-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                    item.isActive
                      ? "bg-igl-purple/10 text-igl-purple-dark"
                      : "text-igl-gray hover:bg-igl-purple/5 hover:text-igl-purple-dark"
                  )}
                >
                  <item.icon className={cn("h-5 w-5", item.isActive ? "text-igl-purple" : "text-igl-gray")} />
                  <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {/* User Profile Section */}
        <div className="flex items-center space-x-3 p-3 rounded-xl bg-igl-purple/5 group-data-[collapsible=icon]:hidden">
          <Avatar className="h-9 w-9 border-2 border-igl-purple/20">
            <AvatarImage src={user?.user_metadata?.avatar_url} />
            <AvatarFallback className="bg-gradient-to-br from-igl-purple to-igl-blue text-white text-xs">
              {user?.email?.substring(0, 2).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-foreground">
              {user?.user_metadata?.first_name || user?.email?.split('@')[0] || 'User'}
            </p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => signOut()}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};

export default DashboardSidebar;