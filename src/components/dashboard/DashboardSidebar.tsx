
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
  PresentationChart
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

const DashboardSidebar = () => {
  const location = useLocation();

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
          icon: PresentationChart,
          isActive: isActiveLink("/dashboard/tools/proposal-generator")
        }
      ]
    },
    {
      label: "Portfolio & Analytics",
      items: [
        {
          title: "RoyalFin",
          url: "/dashboard/royalfin",
          icon: DollarSign,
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
          icon: DollarSign,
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
      className="border-r bg-white transition-all duration-300 ease-in-out"
    >
      <SidebarHeader className="p-4 border-b group-data-[collapsible=icon]:p-2">
        <div className="flex items-center space-x-3 group-data-[collapsible=icon]:justify-center">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-bold text-lg text-gray-900">IGL Platform</span>
            <span className="text-xs text-gray-500">IP Management</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        {menuGroups.map((group) => (
          <SidebarGroup key={group.label} className="mb-6">
            <SidebarGroupLabel className="text-xs font-medium text-gray-500 uppercase tracking-wider px-3 py-2 mb-2 group-data-[collapsible=icon]:hidden">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {item.subItems ? (
                      <Collapsible defaultOpen={item.isActive} className="group-data-[collapsible=icon]:hidden">
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            isActive={item.isActive}
                            className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors data-[state=open]:bg-blue-50 data-[state=open]:text-blue-700"
                          >
                            <div className="flex items-center space-x-3">
                              <item.icon className="h-5 w-5 flex-shrink-0" />
                              <span className="truncate">{item.title}</span>
                              {item.badge && (
                                <Badge variant="secondary" className="ml-auto bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">
                                  {item.badge}
                                </Badge>
                              )}
                            </div>
                            <ChevronRight className="h-4 w-4 transition-transform data-[state=open]:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub className="ml-8 mt-1 space-y-1">
                            {item.subItems.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <Link 
                                    to={subItem.url}
                                    className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                                      isActiveLink(subItem.url) 
                                        ? 'text-blue-700 bg-blue-50 font-medium' 
                                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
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
                          className={`flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                            item.isActive
                              ? 'bg-blue-50 text-blue-700'
                              : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                          }`}
                        >
                          <item.icon className="h-5 w-5 flex-shrink-0" />
                          <span className="truncate group-data-[collapsible=icon]:hidden">{item.title}</span>
                          {item.badge && (
                            <Badge variant="secondary" className="ml-auto bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full group-data-[collapsible=icon]:hidden">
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

      <SidebarFooter className="p-4 border-t group-data-[collapsible=icon]:p-2">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Upgrade Plan</span>
          </div>
          <p className="text-xs text-blue-700 mb-3">
            Unlock advanced IP management features
          </p>
          <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            Upgrade Now
          </Button>
        </div>
        <div className="hidden group-data-[collapsible=icon]:flex justify-center">
          <Button 
            size="sm" 
            className="w-8 h-8 p-0 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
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
