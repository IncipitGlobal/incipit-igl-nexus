
import React from "react";
import { ArrowRight, Code, FileText, Globe, Lock, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const PlatformFeatures = () => {
  const features = [
    {
      icon: <FileText className="h-8 w-8 text-igl-purple" />,
      title: "Licensing & Royalty Engine",
      description: "Advanced legal engine for smart licensing, contracts, and automated royalty distribution."
    },
    {
      icon: <Globe className="h-8 w-8 text-igl-purple" />,
      title: "Co-Branded Product Builder",
      description: "Create, customize, and launch co-branded products with IP owners globally."
    },
    {
      icon: <Code className="h-8 w-8 text-igl-purple" />,
      title: "Developer API & SDK",
      description: "RESTful, modular API and SDK for seamless integration with existing systems."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-igl-purple" />,
      title: "Global Compliance & Fraud Detection",
      description: "AI-powered detection and prevention of fraud while ensuring global compliance."
    },
    {
      icon: <Search className="h-8 w-8 text-igl-purple" />,
      title: "Partner & Affiliate Program",
      description: "Expand your reach through our global network of partners and affiliates."
    },
    {
      icon: <Lock className="h-8 w-8 text-igl-purple" />,
      title: "Secure IP Registration",
      description: "Register and protect your intellectual property with advanced security measures."
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-white to-igl-gray-light" id="platform">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in">
          <div className="inline-block bg-igl-purple/10 text-igl-purple py-1 px-4 rounded-full text-sm font-medium mb-4">
            Platform Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Complete IP Monetization <span className="gradient-text">Ecosystem</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Our comprehensive platform provides all the tools you need to monetize intellectual property at scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 opacity-0 animate-fade-in delay-2">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card opacity-0 animate-fade-in"
              style={{ animationDelay: `${(index * 0.1) + 0.3}s` }}
            >
              <div className="mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <a href="#" className="inline-flex items-center text-igl-purple font-medium hover:underline">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button className="btn-primary inline-flex items-center gap-2">
            Explore All Features <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PlatformFeatures;
