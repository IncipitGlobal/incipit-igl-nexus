
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  BarChart3, 
  FileText, 
  LayoutDashboard, 
  Settings, 
  Shield, 
  Database, 
  DollarSign, 
  FolderArchive, 
  Store, 
  Users,
  ChevronDown,
  ChevronRight,
  Copy,
  FileLock,
  FileCheck,
  PenTool,
  Image
} from "lucide-react";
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";

const DashboardSidebar = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [openSections, setOpenSections] = useState<string[]>(['licensing']);
  
  const toggleSection = (sectionId: string) => {
    setOpenSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId) 
        : [...prev, sectionId]
    );
  };

  const mainMenuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
      exact: true,
    },
    {
      title: "IP Management",
      icon: Shield,
      href: "/dashboard/ip-management",
      exact: false,
    },
    {
      title: "IP Catalog",
      icon: Image,
      href: "/dashboard/ip-catalog",
      exact: false,
      new: true,
    },
  ];

  const licensingItems = [
    {
      title: "Agreements Repository",
      href: "/dashboard/licensing/agreements",
    },
    {
      title: "Contracts Repository", 
      href: "/dashboard/licensing/contracts",
    },
    {
      title: "Templates",
      href: "/dashboard/licensing/templates",
    },
    {
      title: "Signature Requests",
      href: "/dashboard/licensing/signatures",
    },
  ];

  const additionalMenuItems = [
    {
      title: "IP Monetization",
      icon: DollarSign,
      href: "/dashboard/ip-monetization",
      exact: false,
    },
    {
      title: "Service Catalog",
      icon: Store,
      href: "/dashboard/service-catalog",
      exact: false,
    },
    {
      title: "Compliance",
      icon: Shield,
      href: "/dashboard/compliance",
      exact: false,
    },
    {
      title: "Projects",
      icon: FolderArchive,
      href: "/dashboard/projects",
      exact: false,
    },
    {
      title: "Accounting",
      icon: BarChart3,
      href: "/dashboard/accounting",
      exact: false,
    }
  ];

  const isActive = (path: string, exact: boolean = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const isSubActive = (path: string) => {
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
      
      <SidebarContent className="px-2 py-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={isActive(item.href, item.exact)}
                    tooltip={item.title}
                    className={cn(
                      "w-full font-medium relative",
                      isActive(item.href, item.exact) && "bg-igl-purple/10 rounded-md text-igl-purple"
                    )}
                  >
                    <Link to={item.href} className="w-full">
                      <item.icon className="size-5" />
                      <span>{item.title}</span>
                      {item.new && (
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium py-0.5 px-1.5 bg-green-100 text-green-800 rounded-full">
                          New
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              
              {/* Licensing Expandable Section */}
              <SidebarMenuItem className="flex-col items-start">
                <div className={cn(
                  "w-full rounded-md", 
                  (isActive("/dashboard/licensing") || openSections.includes('licensing')) && "bg-igl-purple/10"
                )}>
                  <Accordion
                    type="multiple"
                    value={openSections}
                    className="w-full"
                  >
                    <AccordionItem value="licensing" className="border-none">
                      <div className="flex w-full">
                        <AccordionTrigger
                          className={cn(
                            "flex w-full py-2 px-3 justify-between text-sm hover:no-underline",
                            isActive("/dashboard/licensing") && "text-igl-purple font-medium",
                          )}
                          onClick={() => toggleSection('licensing')}
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="size-5 flex-shrink-0" />
                            <span className="text-sm">Licensing</span>
                          </div>
                        </AccordionTrigger>
                      </div>
                      
                      <AccordionContent className="pl-10 pt-1 pb-1">
                        {licensingItems.map((subItem) => (
                          <Link 
                            key={subItem.title}
                            to={subItem.href}
                            className={cn(
                              "flex items-center py-1.5 px-2 text-sm rounded hover:bg-igl-purple/5 transition-colors",
                              isSubActive(subItem.href) ? "text-igl-purple font-medium" : "text-gray-700 dark:text-gray-300"
                            )}
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </SidebarMenuItem>
              
              {/* More menu items */}
              {additionalMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={isActive(item.href, item.exact)}
                    tooltip={item.title}
                    className={cn(
                      "w-full font-medium",
                      isActive(item.href, item.exact) && "bg-igl-purple/10 rounded-md text-igl-purple"
                    )}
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
            <SidebarMenuButton 
              asChild 
              tooltip="Settings"
              className={cn(
                "w-full font-medium",
                isActive("/dashboard/settings") && "bg-igl-purple/10 rounded-md text-igl-purple"
              )}
            >
              <Link to="/dashboard/settings">
                <Settings className="size-5" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild 
              tooltip="Profile"
              className={cn(
                "w-full font-medium",
                isActive("/dashboard/profile") && "bg-igl-purple/10 rounded-md text-igl-purple"
              )}
            >
              <Link to="/dashboard/profile">
                <Users className="size-5" />
                <span>Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
