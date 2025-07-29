import React, { useState } from "react";
import { ArrowRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);

  const footerLinks = {
    Platform: [
      { label: "Features", href: "/features" },
      { label: "IP Portfolio", href: "/ip-portfolio" },
      { label: "Licensing Tools", href: "/licensing-tools" },
      { label: "Services", href: "/services" },
      { label: "Security", href: "/security" },
      { label: "Live IPs", href: "/live-ips" },
    ],
    Resources: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/api-reference" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Help Center", href: "/help" },
    ],
    Company: [
      { label: "About Us", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Contact", href: "/contact" },
      { label: "Partners", href: "/partners" },
    ],
    Legal: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
      { label: "Licensing", href: "/licensing-terms" },
      { label: "Affiliate Program", href: "/affiliate-program" },
    ]
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address to subscribe.",
        variant: "destructive"
      });
      return;
    }
    
    if (!acceptTerms) {
      toast({
        title: "Terms acceptance required",
        description: "Please accept our terms and conditions to subscribe.",
        variant: "destructive"
      });
      return;
    }
    
    // Here you would normally send the email to your backend
    console.log("Subscribing email:", email);
    
    toast({
      title: "Subscription successful!",
      description: "Thank you for subscribing to our newsletter.",
    });
    
    setEmail("");
    setAcceptTerms(false);
  };

  return (
    <footer className="bg-igl-gray-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Link to="/" className="text-2xl font-bold gradient-text">Incipit Global</Link>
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
                    <Link 
                      to={link.href} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter for the latest news, updates, and exclusive content.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    type="email"
                    placeholder="Your email address"
                    className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button type="submit" className="bg-igl-purple hover:bg-igl-purple-dark">
                    Subscribe
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="terms" 
                    checked={acceptTerms}
                    onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                  />
                  <label 
                    htmlFor="terms" 
                    className="text-sm text-gray-400 cursor-pointer"
                  >
                    I agree to the{" "}
                    <Link to="/terms" className="text-igl-purple hover:underline">
                      Terms and Conditions
                    </Link>
                    {" "}and{" "}
                    <Link to="/privacy" className="text-igl-purple hover:underline">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
              </form>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center space-x-4">
                  <span className="text-gray-400">Select Language:</span>
                  <LanguageSwitcher />
                </div>
              </div>
              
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
