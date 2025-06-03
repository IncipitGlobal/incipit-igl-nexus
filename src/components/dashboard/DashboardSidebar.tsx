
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
  Eye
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
import { ChevronRight } from "lucide-react";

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
          title: "My IP Assets",
          url: "/dashboard/ip-assets",
          icon: Shield,
          isActive: isActiveLink("/dashboard/ip-assets")
        },
        {
          title: "IP Management",
          url: "/dashboard/ip-management",
          icon: FileText,
          isActive: isActiveLink("/dashboard/ip-management")
        },
        {
          title: "Global IP Registry",
          url: "/dashboard/global-ip-registry",
          icon: Eye,
          isActive: isActiveLink("/dashboard/global-ip-registry"),
          badge: "Public"
        }
      ]
    },
    {
      label: "Licensing & Legal",
      items: [
        {
          title: "Licensing",
          url: "/dashboard/licensing",
          icon: Scale,
          isActive: isActiveLink("/dashboard/licensing"),
          subItems: [
            { title: "Agreements Repository", url: "/dashboard/licensing/agreements" },
            { title: "Contracts Repository", url: "/dashboard/licensing/contracts" },
            { title: "Templates", url: "/dashboard/licensing/templates" },
            { title: "Signature Requests", url: "/dashboard/licensing/signatures" }
          ]
        },
        {
          title: "Agreement Builder",
          url: "/dashboard/agreement-builder",
          icon: FileText,
          isActive: isActiveLink("/dashboard/agreement-builder"),
          badge: "AI"
        }
      ]
    },
    {
      label: "Discovery & Marketplace",
      items: [
        {
          title: "IP Catalog",
          url: "/dashboard/ip-catalog",
          icon: Search,
          isActive: isActiveLink("/dashboard/ip-catalog")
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
      label: "Services & Collaboration",
      items: [
        {
          title: "Services",
          url: "/dashboard/services",
          icon: Briefcase,
          isActive: isActiveLink("/dashboard/services")
        },
        {
          title: "Co-Creation",
          url: "/dashboard/co-creation",
          icon: Users,
          isActive: isActiveLink("/dashboard/co-creation")
        },
        {
          title: "Service Catalog",
          url: "/dashboard/service-catalog",
          icon: Building,
          isActive: isActiveLink("/dashboard/service-catalog")
        }
      ]
    },
    {
      label: "Intelligence & Analytics",
      items: [
        {
          title: "Knowledge Base",
          url: "/dashboard/knowledge-base",
          icon: BookOpen,
          isActive: isActiveLink("/dashboard/knowledge-base")
        },
        {
          title: "IP AI Intelligence",
          url: "/dashboard/ip-ai-intelligence",
          icon: Brain,
          isActive: isActiveLink("/dashboard/ip-ai-intelligence"),
          badge: "AI"
        },
        {
          title: "Analytics",
          url: "/dashboard/analytics",
          icon: BarChart3,
          isActive: isActiveLink("/dashboard/analytics")
        }
      ]
    },
    {
      label: "Business Operations",
      items: [
        {
          title: "Compliance",
          url: "/dashboard/compliance",
          icon: CheckSquare,
          isActive: isActiveLink("/dashboard/compliance")
        },
        {
          title: "Projects",
          url: "/dashboard/projects",
          icon: Lightbulb,
          isActive: isActiveLink("/dashboard/projects")
        },
        {
          title: "Accounting",
          url: "/dashboard/accounting",
          icon: Calculator,
          isActive: isActiveLink("/dashboard/accounting")
        }
      ]
    },
    {
      label: "Account",
      items: [
        {
          title: "Wallet",
          url: "/dashboard/wallet",
          icon: Wallet,
          isActive: isActiveLink("/dashboard/wallet")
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
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Globe className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-gray-900">IGL Platform</span>
            <span className="text-xs text-gray-500">IP Management</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3">
        {menuGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 py-2">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {item.subItems ? (
                      <Collapsible defaultOpen={item.isActive}>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            isActive={item.isActive}
                            className="flex items-center justify-between w-full hover:bg-gray-100 data-[state=open]:bg-gray-100 dark:hover:bg-gray-800 dark:data-[state=open]:bg-gray-800"
                          >
                            <div className="flex items-center">
                              <item.icon className="h-4 w-4 mr-3" />
                              <span>{item.title}</span>
                              {item.badge && (
                                <Badge variant="secondary" className="ml-2 text-xs">
                                  {item.badge}
                                </Badge>
                              )}
                            </div>
                            <ChevronRight className="h-4 w-4 transition-transform data-[state=open]:rotate-90" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.subItems.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton asChild>
                                  <Link 
                                    to={subItem.url}
                                    className={`${
                                      isActiveLink(subItem.url) 
                                        ? 'text-blue-600 bg-blue-50 font-medium' 
                                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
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
                      <SidebarMenuButton asChild isActive={item.isActive}>
                        <Link 
                          to={item.url}
                          className="flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                          {item.badge && (
                            <Badge variant="secondary" className="ml-auto text-xs">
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

      <SidebarFooter className="p-4">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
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
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};

export default DashboardSidebar;
