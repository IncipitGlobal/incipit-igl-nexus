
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
  Image,
  Zap,
  User,
  BookOpen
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
      title: "IP Assets",
      icon: Shield,
      href: "/dashboard/ip-assets",
      exact: false,
      new: true,
    },
    {
      title: "IP Catalog",
      icon: Image,
      href: "/dashboard/ip-catalog",
      exact: false,
      new: false,
    },
    {
      title: "Services",
      icon: Store,
      href: "/dashboard/services",
      exact: false,
      new: true,
    },
    {
      title: "Co-Creation",
      icon: Zap,
      href: "/dashboard/co-creation",
      exact: false,
      new: true,
    },
    {
      title: "Knowledge Base",
      icon: BookOpen,
      href: "/dashboard/knowledge-base",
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

  // Custom gradient classes
  const activeGradientClass = "bg-gradient-to-r from-[#a259ff]/10 to-[#3bbdf4]/10 text-[#1d1f33] border-l-[3px] border-[#3bbdf4]";
  const hoverGradientClass = "hover:bg-[#e8ddfb] hover:text-[#1d1f33]";
  const badgeGradientClass = "bg-gradient-to-r from-[#f9b7c3] to-[#a259ff] text-white";

  return (
    <Sidebar className="bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <SidebarHeader className="flex items-center justify-center h-16 px-4 border-b border-gray-200 dark:border-gray-700">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl md:text-2xl font-bold text-[#1d1f33] dark:text-white">
            Incipit
          </span>
        </Link>
        <SidebarTrigger className="ml-auto md:hidden text-[#1d1f33] dark:text-white" />
      </SidebarHeader>
      
      <SidebarContent className="px-3 py-3">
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
                      "w-full font-medium relative transition-colors",
                      isActive(item.href, item.exact) 
                        ? activeGradientClass 
                        : `text-[#888da9] ${hoverGradientClass}`
                    )}
                  >
                    <Link to={item.href} className="w-full">
                      <item.icon className={cn(
                        "size-5",
                        isActive(item.href, item.exact) ? "text-[#3bbdf4]" : "text-[#888da9]"
                      )} />
                      <span>{item.title}</span>
                      {item.new && (
                        <span className={`absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium py-0.5 px-1.5 rounded-full ${badgeGradientClass}`}>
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
                  (isActive("/dashboard/licensing") || openSections.includes('licensing')) 
                    ? activeGradientClass
                    : ""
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
                            isActive("/dashboard/licensing") 
                              ? "text-[#1d1f33] font-medium" 
                              : `text-[#888da9] ${hoverGradientClass}`
                          )}
                          onClick={() => toggleSection('licensing')}
                        >
                          <div className="flex items-center gap-3">
                            <FileText className={cn(
                              "size-5 flex-shrink-0",
                              isActive("/dashboard/licensing") ? "text-[#3bbdf4]" : "text-[#888da9]"
                            )} />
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
                              "flex items-center py-1.5 px-2 text-sm rounded hover:bg-[#e8ddfb] transition-colors",
                              isSubActive(subItem.href) 
                                ? "text-[#3bbdf4] font-medium" 
                                : "text-[#888da9] hover:text-[#1d1f33]"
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
                      "w-full font-medium transition-colors",
                      isActive(item.href, item.exact) 
                        ? activeGradientClass
                        : `text-[#888da9] ${hoverGradientClass}`
                    )}
                  >
                    <Link to={item.href} className="w-full">
                      <item.icon className={cn(
                        "size-5",
                        isActive(item.href, item.exact) ? "text-[#3bbdf4]" : "text-[#888da9]"
                      )} />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4 border-t border-gray-200 dark:border-gray-700">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild 
              tooltip="Profile"
              className={cn(
                "w-full font-medium transition-colors",
                isActive("/dashboard/profile") 
                  ? activeGradientClass
                  : `text-[#888da9] ${hoverGradientClass}`
              )}
            >
              <Link to="/dashboard/profile">
                <User className={cn(
                  "size-5",
                  isActive("/dashboard/profile") ? "text-[#3bbdf4]" : "text-[#888da9]"
                )} />
                <span>Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarMenuItem>
            <SidebarMenuButton 
              asChild 
              tooltip="Settings"
              className={cn(
                "w-full font-medium transition-colors",
                isActive("/dashboard/settings") 
                  ? activeGradientClass
                  : `text-[#888da9] ${hoverGradientClass}`
              )}
            >
              <Link to="/dashboard/settings">
                <Settings className={cn(
                  "size-5",
                  isActive("/dashboard/settings") ? "text-[#3bbdf4]" : "text-[#888da9]"
                )} />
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
