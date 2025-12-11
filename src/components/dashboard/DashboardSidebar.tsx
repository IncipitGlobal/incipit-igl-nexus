import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  BarChart3,
  FileText,
  Shield,
  Settings,
  Search,
  Briefcase,
  Users,
  Globe,
  Lightbulb,
  BookOpen,
  DollarSign,
  Home,
  Wallet,
  Building,
  Brain,
  Scale,
  CheckSquare,
  Calculator,
  Heart,
  Sparkles,
  Eye,
  TrendingUp,
  ChevronRight,
  FileSpreadsheet,
  Presentation,
  Coins,
  PiggyBank,
  CreditCard,
  LogOut
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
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

const DashboardSidebar = () => {
  const location = useLocation();
  const { user, signOut } = useMultiRoleAuth();

  const isActiveLink = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  const menuGroups = [
    {
      label: "Overview",
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
          icon: Home,
          isActive: location.pathname === "/dashboard"
        }
      ]
    },
    {
      label: "IP Management",
      items: [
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
          icon: Eye,
          isActive: isActiveLink("/dashboard/global-ip-registry")
        },
        {
          title: "IP Registry AI",
          url: "/dashboard/ip-registry",
          icon: Brain,
          isActive: isActiveLink("/dashboard/ip-registry"),
          badge: "AI"
        }
      ]
    },
    {
      label: "Licensing & Legal",
      items: [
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
          icon: Users,
          isActive: isActiveLink("/dashboard/co-creation"),
          badge: "New"
        },
        {
          title: "Licensing",
          url: "/dashboard/licensing",
          icon: Scale,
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
        }
      ]
    },
    {
      label: "Tools",
      items: [
        {
          title: "Invoice Generator",
          url: "/dashboard/tools/invoice-generator",
          icon: FileSpreadsheet,
          isActive: isActiveLink("/dashboard/tools/invoice-generator")
        },
        {
          title: "Proposal Generator",
          url: "/dashboard/tools/proposal-generator",
          icon: Presentation,
          isActive: isActiveLink("/dashboard/tools/proposal-generator")
        }
      ]
    },
    {
      label: "Finance & Wallet",
      items: [
        {
          title: "Wallet",
          url: "/dashboard/wallet",
          icon: Wallet,
          isActive: isActiveLink("/dashboard/wallet"),
          subItems: [
            { title: "Overview", url: "/dashboard/wallet" },
            { title: "Transactions", url: "/dashboard/wallet/transactions" },
            { title: "Staking", url: "/dashboard/wallet/staking" }
          ]
        },
        {
          title: "RoyalFin",
          url: "/dashboard/royalfin",
          icon: PiggyBank,
          isActive: isActiveLink("/dashboard/royalfin"),
          subItems: [
            { title: "Overview", url: "/dashboard/royalfin" },
            { title: "Analytics", url: "/dashboard/royalfin/analytics" }
          ]
        },
        {
          title: "IP Yield Hub",
          url: "/dashboard/ip-yield-hub",
          icon: TrendingUp,
          isActive: isActiveLink("/dashboard/ip-yield-hub"),
          subItems: [
            { title: "Overview", url: "/dashboard/ip-yield-hub" },
            { title: "Analytics", url: "/dashboard/ip-yield-hub/analytics" }
          ]
        },
        {
          title: "IP Monetization",
          url: "/dashboard/ip-monetization",
          icon: Coins,
          isActive: isActiveLink("/dashboard/ip-monetization")
        }
      ]
    },
    {
      label: "Account",
      items: [
        {
          title: "Profile",
          url: "/dashboard/profile",
          icon: Users,
          isActive: isActiveLink("/dashboard/profile")
        },
        {
          title: "Knowledge Base",
          url: "/dashboard/knowledge-base",
          icon: BookOpen,
          isActive: isActiveLink("/dashboard/knowledge-base"),
          badge: "New"
        },
        {
          title: "Settings",
          url: "/dashboard/settings",
          icon: Settings,
          isActive: isActiveLink("/dashboard/settings")
        }
      ]
    }
  ];

  return (
    <Sidebar 
      variant="inset" 
      collapsible="icon" 
      className="border-r border-sidebar-border bg-sidebar transition-all duration-300 ease-in-out"
    >
      <SidebarHeader className="p-4 border-b border-sidebar-border group-data-[collapsible=icon]:p-2">
        <div className="flex items-center space-x-3 group-data-[collapsible=icon]:justify-center">
          <div className="w-10 h-10 bg-gradient-to-br from-igl-purple to-igl-blue rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-bold text-lg bg-gradient-to-r from-igl-purple to-igl-blue bg-clip-text text-transparent">IGL Platform</span>
            <span className="text-xs text-muted-foreground">IP Management</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4 overflow-y-auto">
        {menuGroups.map((group) => (
          <SidebarGroup key={group.label} className="mb-4">
            <SidebarGroupLabel className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-3 py-2 mb-1 group-data-[collapsible=icon]:hidden">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-0.5">
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {item.subItems ? (
                      <Collapsible defaultOpen={item.isActive} className="group-data-[collapsible=icon]:hidden">
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            isActive={item.isActive}
                            className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                              item.isActive
                                ? 'bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 text-igl-purple border-l-2 border-igl-purple'
                                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              <item.icon className={`h-4 w-4 flex-shrink-0 ${item.isActive ? 'text-igl-purple' : ''}`} />
                              <span className="truncate">{item.title}</span>
                              {item.badge && (
                                <Badge 
                                  variant="secondary" 
                                  className={`ml-auto text-[10px] px-1.5 py-0 rounded-full font-medium ${
                                    item.badge === 'AI' 
                                      ? 'bg-gradient-to-r from-igl-purple to-igl-blue text-white' 
                                      : 'bg-igl-purple/10 text-igl-purple'
                                  }`}
                                >
                                  {item.badge}
                                </Badge>
                              )}
                            </div>
                            <ChevronRight className="h-4 w-4 transition-transform duration-200 data-[state=open]:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub className="ml-6 mt-1 space-y-0.5 border-l border-sidebar-border pl-3">
                            {item.subItems.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <Link 
                                    to={subItem.url}
                                    className={`block px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
                                      isActiveLink(subItem.url) 
                                        ? 'text-igl-purple font-medium bg-igl-purple/5' 
                                        : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent'
                                    }`}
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
                          className={`flex items-center space-x-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                            item.isActive
                              ? 'bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 text-igl-purple border-l-2 border-igl-purple'
                              : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                          }`}
                        >
                          <item.icon className={`h-4 w-4 flex-shrink-0 ${item.isActive ? 'text-igl-purple' : ''}`} />
                          <span className="truncate group-data-[collapsible=icon]:hidden">{item.title}</span>
                          {item.badge && (
                            <Badge 
                              variant="secondary" 
                              className={`ml-auto text-[10px] px-1.5 py-0 rounded-full font-medium group-data-[collapsible=icon]:hidden ${
                                item.badge === 'AI' 
                                  ? 'bg-gradient-to-r from-igl-purple to-igl-blue text-white' 
                                  : 'bg-igl-purple/10 text-igl-purple'
                              }`}
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-sidebar-border group-data-[collapsible=icon]:p-2">
        {/* User Profile Section */}
        <div className="flex items-center space-x-3 p-2 rounded-lg bg-sidebar-accent/50 mb-3 group-data-[collapsible=icon]:hidden">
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

        {/* Upgrade Card */}
        <div className="bg-gradient-to-br from-igl-purple/5 via-igl-blue/5 to-igl-purple/10 rounded-xl p-4 border border-igl-purple/10 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-igl-purple to-igl-blue rounded-lg flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">Go Premium</span>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Unlock advanced IP management and analytics features
          </p>
          <Button 
            size="sm" 
            className="w-full bg-gradient-to-r from-igl-purple to-igl-blue hover:from-igl-purple-dark hover:to-igl-blue text-white shadow-lg shadow-igl-purple/20"
          >
            Upgrade Now
          </Button>
        </div>
        
        {/* Collapsed state button */}
        <div className="hidden group-data-[collapsible=icon]:flex justify-center">
          <Button 
            size="sm" 
            className="w-9 h-9 p-0 bg-gradient-to-r from-igl-purple to-igl-blue text-white rounded-lg shadow-lg"
            title="Upgrade Plan"
          >
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};

export default DashboardSidebar;