
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardTopNav from "../components/dashboard/DashboardTopNav";
import DashboardMobileNav from "../components/dashboard/DashboardMobileNav";
import { SidebarProvider } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full bg-gray-50 dark:bg-gray-900">
        <DashboardSidebar />
        
        <div className="flex flex-col flex-grow w-full transition-all duration-300">
          <DashboardTopNav />
          
          <main className="flex-grow p-6 overflow-auto">
            <Outlet />
          </main>
          
          <DashboardMobileNav />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
