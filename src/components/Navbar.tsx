import React, { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Book, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import AuthModal from "./auth/AuthModal";
import { Link } from "react-router-dom";
import { useUser, useDemoLogin } from "@/contexts/UserContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { user, logout } = useUser();
  const demoLogin = useDemoLogin();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const primaryNavLinks = [
    { name: "Platform", href: "#platform", hasDropdown: true, dropdownItems: [
      { name: "Features", href: "/features" },
      { name: "IP Registration", href: "/platform/ip-registration" },
      { name: "Licensing Tools", href: "/licensing-tools" },
      { name: "API & SDK", href: "/api-reference" },
      { name: "Services", href: "/services" },
    ]},
    { name: "Live IPs", href: "/live-ips", hasDropdown: false },
    { name: "Co-Creation", href: "/co-creation", hasDropdown: false },
    { name: "Use Cases", href: "/use-cases", hasDropdown: false },
    { name: "Blog", href: "/blog", hasDropdown: false },
    { name: "Pricing", href: "/pricing", hasDropdown: false },
    { name: "Help", href: "#help", hasDropdown: true, dropdownItems: [
      { name: "Documentation", href: "/docs" },
      { name: "API Reference", href: "/api-reference" },
      { name: "Help Center", href: "/help" },
    ]},
    { name: "Partners", href: "/partners", hasDropdown: false },
  ];

  // Handle login/signup buttons or user menu
  const renderAuthSection = () => {
    if (user) {
      return (
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center text-sm font-medium px-2 py-1 rounded-full bg-igl-purple/10 text-igl-purple">
            <span className="mr-1">💰</span>
            <span>{user.iglBalance.toLocaleString()} IGL</span>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-8 w-8 rounded-full"
                aria-label="User menu"
              >
                <Avatar>
                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                  <AvatarFallback>{user.name ? user.name.substring(0, 2).toUpperCase() : "UN"}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>{user.name}</span>
                  <span className="text-xs text-gray-500">{user.email}</span>
                  <div className="md:hidden flex items-center mt-1 text-sm">
                    <span className="mr-1">💰</span>
                    <span>{user.iglBalance.toLocaleString()} IGL</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard/wallet" className="flex items-center">
                  <Wallet className="mr-2 h-4 w-4" />
                  <span>Wallet</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard/knowledge-base" className="flex items-center">
                  <Book className="mr-2 h-4 w-4" />
                  <span>Knowledge Base</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-2">
        <LanguageSwitcher />
        <Button
          variant="outline"
          size="sm"
          className="border-igl-purple text-igl-purple hover:bg-igl-purple/10"
          onClick={() => setAuthModalOpen(true)}
        >
          Sign In
        </Button>
        <Button
          variant="default"
          size="sm"
          className="bg-gradient-to-r from-igl-purple to-igl-blue hover:opacity-90 text-white"
          onClick={() => setAuthModalOpen(true)}
        >
          Sign Up
        </Button>
        {/* For development only - remove in production */}
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={demoLogin}
          className="hidden lg:flex"
        >
          Demo Login
        </Button>
      </div>
    );
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white bg-opacity-90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="text-xl md:text-2xl font-bold gradient-text">
                Incipit Global
              </Link>
            </div>
            
            {/* Desktop menu */}
            <div className="hidden md:flex items-center space-x-1">
              {primaryNavLinks.map((link) => (
                <div key={link.name} className="relative group">
                  {link.hasDropdown ? (
                    <button className={`px-3 py-2 rounded-md text-sm font-medium inline-flex items-center ${
                      isScrolled ? "text-gray-800 hover:text-igl-purple" : "text-white hover:text-igl-purple"
                    }`}>
                      {link.name}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      className={`px-3 py-2 rounded-md text-sm font-medium ${
                        isScrolled ? "text-gray-800 hover:text-igl-purple" : "text-white hover:text-igl-purple"
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                  
                  {link.hasDropdown && (
                    <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg overflow-hidden z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-1">
                        {link.dropdownItems?.map((item) => (
                          <Link
                            key={item.name}
                            to={item.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {renderAuthSection()}
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              {user && (
                <div className="flex items-center gap-2 mr-2">
                  <div className="text-xs font-medium px-2 py-1 rounded-full bg-igl-purple/10 text-igl-purple">
                    <span>💰 {user.iglBalance.toLocaleString()}</span>
                  </div>
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>{user.name ? user.name.substring(0, 2).toUpperCase() : "UN"}</AvatarFallback>
                  </Avatar>
                </div>
              )}
              <LanguageSwitcher />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md focus:outline-none"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {primaryNavLinks.map((link) => (
                <React.Fragment key={link.name}>
                  <Link
                    to={link.href}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-gray-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  
                  {link.hasDropdown && link.dropdownItems?.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-3 py-2 pl-6 rounded-md text-sm text-gray-600 hover:bg-gray-100"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      - {item.name}
                    </Link>
                  ))}
                </React.Fragment>
              ))}
              
              {!user && (
                <div className="pt-4 pb-2 border-t border-gray-200">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mb-2 border-igl-purple text-igl-purple"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalOpen(true);
                    }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full bg-gradient-to-r from-igl-purple to-igl-blue"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalOpen(true);
                    }}
                  >
                    Sign Up
                  </Button>
                  {/* For development only - remove in production */}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="w-full mt-2" 
                    onClick={() => {
                      demoLogin();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Demo Login
                  </Button>
                </div>
              )}
              
              {user && (
                <div className="pt-4 pb-2 border-t border-gray-200">
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full mb-2">
                      Dashboard
                    </Button>
                  </Link>
                  <Link to="/dashboard/wallet" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full mb-2 flex items-center justify-center">
                      <Wallet className="mr-2 h-4 w-4" />
                      Wallet
                    </Button>
                  </Link>
                  <Link to="/dashboard/knowledge-base" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full mb-2 flex items-center justify-center">
                      <Book className="mr-2 h-4 w-4" />
                      Knowledge Base
                    </Button>
                  </Link>
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                  >
                    Log Out
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
      
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
};

export default Navbar;
