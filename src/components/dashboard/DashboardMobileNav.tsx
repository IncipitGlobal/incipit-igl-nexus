
import React from "react";
import { Link } from "react-router-dom";
import { LayoutDashboard, Shield, Settings, User } from "lucide-react";

const DashboardMobileNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white dark:bg-gray-950 dark:border-gray-800 z-40">
      <nav className="flex justify-around py-2">
        <Link to="/dashboard" className="flex flex-col items-center p-2 text-igl-purple">
          <LayoutDashboard size={24} />
          <span className="text-xs mt-1">Dashboard</span>
        </Link>
        <Link to="/dashboard/ip-management" className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-300">
          <Shield size={24} />
          <span className="text-xs mt-1">IP</span>
        </Link>
        <Link to="/dashboard/profile" className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-300">
          <User size={24} />
          <span className="text-xs mt-1">Profile</span>
        </Link>
        <Link to="/dashboard/settings" className="flex flex-col items-center p-2 text-gray-600 dark:text-gray-300">
          <Settings size={24} />
          <span className="text-xs mt-1">Settings</span>
        </Link>
      </nav>
    </div>
  );
};

export default DashboardMobileNav;
