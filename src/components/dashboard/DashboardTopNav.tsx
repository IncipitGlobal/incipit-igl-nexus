import React, { useState } from "react";
import { Moon, Search, Settings, Sun, User, LogOut, Wallet, Shield } from "lucide-react";
import UnifiedNotificationSystem from "./UnifiedNotificationSystem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useUser } from "@/contexts/UserContext";
import { useMultiRoleAuth } from "@/contexts/MultiRoleAuthContext";
import { Link } from "react-router-dom";

const DashboardTopNav = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  // Multi-role auth for admin check
  let hasRole: (role: string) => boolean = () => false;
  try {
    const authContext = useMultiRoleAuth();
    hasRole = authContext.hasRole;
  } catch (error) {
    console.error('MultiRoleAuth error:', error);
  }
  
  const isAdmin = hasRole('admin');
  
  // Add error boundary for useUser hook
  let user, logout;
  try {
    const userContext = useUser();
    user = userContext.user;
    logout = userContext.logout;
  } catch (error) {
    console.error('UserContext error:', error);
    // Fallback values
    user = null;
    logout = () => {};
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 dark:bg-gray-950 dark:border-gray-800">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="ml-0" />
        <div className="relative w-full max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
          <Input
            type="search"
            placeholder="Search..."
            className="w-full bg-gray-100 dark:bg-gray-800 pl-8 focus-visible:ring-igl-purple"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDarkMode}
          className="text-gray-700 dark:text-gray-300"
        >
          {darkMode ? (
            <Sun className="h-[1.2rem] w-[1.2rem]" />
          ) : (
            <Moon className="h-[1.2rem] w-[1.2rem]" />
          )}
          <span className="sr-only">Toggle dark mode</span>
        </Button>
        
        <UnifiedNotificationSystem />
        
        <LanguageSwitcher />
        
        <div className="hidden md:flex items-center text-sm font-medium px-3 py-1.5 rounded-full bg-igl-purple/10 text-igl-purple">
          <span className="mr-1">💰</span>
          <span>{user?.iglBalance?.toLocaleString() || "0"} IGL</span>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="relative h-10 w-10 rounded-full"
              aria-label="User menu"
            >
              <Avatar>
                <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name || "User"} />
                <AvatarFallback>
                  {user?.name ? user.name.substring(0, 2).toUpperCase() : "UN"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="font-semibold">{user?.name || "Guest User"}</span>
                <span className="text-xs text-gray-500">{user?.email || "guest@example.com"}</span>
                <div className="md:hidden flex items-center mt-1 text-sm">
                  <span className="mr-1">💰</span>
                  <span>{user?.iglBalance?.toLocaleString() || "0"} IGL</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {isAdmin && (
              <DropdownMenuItem asChild>
                <Link to="/admin" className="flex items-center text-purple-600 font-medium">
                  <Shield className="mr-2 h-4 w-4" />
                  <span>Admin Dashboard</span>
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <Link to="/dashboard/profile" className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/dashboard/wallet" className="flex items-center">
                <Wallet className="mr-2 h-4 w-4" />
                <span>Wallet</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/dashboard/settings" className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="flex items-center text-red-500 focus:bg-red-50 focus:text-red-500">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default DashboardTopNav;
