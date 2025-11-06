
import React, { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "./LanguageSwitcher";
import { Link } from "react-router-dom";
import { useMultiRoleAuth } from "@/contexts/MultiRoleAuthContext";
import { UserMenu } from "@/components/auth/UserMenu";
import { AuthButton } from "@/components/auth/AuthButton";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, profile, loading } = useMultiRoleAuth();
  const { t } = useTranslation();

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
      { name: "IP Portfolio", href: "/ip-portfolio" },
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
    if (loading) {
      return (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
        </div>
      );
    }

    if (user && profile) {
      return (
        <div className="flex items-center gap-2">
          <UserMenu />
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-2">
        <LanguageSwitcher />
        <AuthButton
          mode="signin"
          variant="outline"
          className="border-igl-purple text-igl-purple hover:bg-igl-purple/10"
        >
          {t('nav.login')}
        </AuthButton>
        <AuthButton
          mode="signup"
          variant="default"
          className="bg-gradient-to-r from-igl-purple to-igl-blue hover:opacity-90 text-white"
        >
          {t('nav.signup')}
        </AuthButton>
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
              {!loading && user && profile && (
                <div className="flex items-center gap-2 mr-2">
                  <UserMenu />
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
              
              {!loading && !user && (
                <div className="pt-4 pb-2 border-t border-gray-200">
                  <div className="space-y-2 px-3">
                    <AuthButton
                      mode="signin"
                      variant="outline"
                      className="w-full border-igl-purple text-igl-purple"
                    >
                      {t('nav.login')}
                    </AuthButton>
                    <AuthButton
                      mode="signup"
                      variant="default"
                      className="w-full bg-gradient-to-r from-igl-purple to-igl-blue"
                    >
                      {t('nav.signup')}
                    </AuthButton>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
