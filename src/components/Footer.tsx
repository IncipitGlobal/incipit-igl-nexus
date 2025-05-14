
import React from "react";
import { ArrowRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const footerLinks = {
    Platform: [
      { label: "Features", href: "#platform" },
      { label: "Licensing Tools", href: "#licensing" },
      { label: "Wallet", href: "#wallet" },
      { label: "Security", href: "#security" },
    ],
    Resources: [
      { label: "Documentation", href: "#docs" },
      { label: "API Reference", href: "#api" },
      { label: "Success Stories", href: "#stories" },
      { label: "Help Center", href: "#help" },
    ],
    Company: [
      { label: "About Us", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Press", href: "#press" },
      { label: "Contact", href: "#contact" },
    ],
    Legal: [
      { label: "Terms", href: "#terms" },
      { label: "Privacy", href: "#privacy" },
      { label: "Cookies", href: "#cookies" },
      { label: "Licensing", href: "#licensing-terms" },
    ]
  };

  return (
    <footer className="bg-igl-gray-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-2xl font-bold gradient-text">Incipit Global</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-xs">
              The revolutionary platform for AI-powered IP monetization, licensing, and global distribution.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-igl-purple transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-igl-purple transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-igl-purple transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-igl-purple transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-4">
                <span className="text-gray-400">Select Language:</span>
                <LanguageSwitcher />
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center">
                <Button 
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 border-white/20 text-white flex items-center gap-2"
                >
                  Sign Up and Get 1000 Free IGL
                  <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Incipit Global. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
