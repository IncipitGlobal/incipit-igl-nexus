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
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-lm-line/60 bg-background/75 backdrop-blur-md px-4 font-lm">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="ml-0" />
        <div className="relative w-full max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-lm-body" />
          <Input
            type="search"
            placeholder="Search assets, deals, partners…"
            className="w-full md:w-80 rounded-full bg-lm-canvas border-lm-line pl-8 focus-visible:ring-lm-accent/30"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDarkMode}
          className="text-lm-body hover:text-lm-ink"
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
                <span className="text-xs text-lm-body">{user?.email || "guest@example.com"}</span>
                
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {isAdmin && (
              <DropdownMenuItem asChild>
                <Link to="/admin" className="flex items-center text-lm-accent font-medium">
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
            <DropdownMenuItem onClick={logout} className="flex items-center text-destructive focus:text-destructive">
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
