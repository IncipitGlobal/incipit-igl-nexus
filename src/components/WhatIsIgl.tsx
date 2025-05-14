
import React from "react";
import { ArrowRight, CreditCard, Globe, Lock, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatIsIgl = () => {
  const iglFeatures = [
    {
      icon: <CreditCard className="h-8 w-8 text-igl-purple" />,
      title: "Credit-Money System",
      description: "Not a cryptocurrency, but a flexible internal settlement unit used across all platform actions."
    },
    {
      icon: <Globe className="h-8 w-8 text-igl-purple" />,
      title: "Global Transactions",
      description: "Power marketplace transactions, licensing flows, and royalty payments across borders."
    },
    {
      icon: <Wallet className="h-8 w-8 text-igl-purple" />,
      title: "Stakeholder Incentives",
      description: "Reward creators, fans, and partners through a unified economic system."
    },
    {
      icon: <Lock className="h-8 w-8 text-igl-purple" />,
      title: "Secure Value Exchange",
      description: "Facilitate secure, transparent IP-based transactions without traditional banking delays."
    }
  ];

  return (
    <section className="section-padding bg-white" id="what-is-igl">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 opacity-0 animate-fade-in">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative">
                <div className="absolute inset-0 bg-gradient-radial from-igl-purple/20 to-transparent rounded-full animate-pulse-slow"></div>
                
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <div className="text-center">
                    <span className="block text-5xl font-bold bg-gradient-to-r from-igl-purple to-igl-blue bg-clip-text text-transparent">IGL</span>
                    <span className="block text-sm text-gray-500 mt-1">Incipit Global Ledger</span>
                  </div>
                </div>
                
                {/* Orbiting elements */}
                {[0, 1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className="absolute w-16 h-16 bg-white rounded-lg shadow-lg flex items-center justify-center"
                    style={{ 
                      top: `${50 + 35 * Math.sin(i * (Math.PI / 2))}%`,
                      left: `${50 + 35 * Math.cos(i * (Math.PI / 2))}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    {iglFeatures[i].icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 opacity-0 animate-fade-in delay-2">
            <div className="inline-block bg-igl-purple/10 text-igl-purple py-1 px-4 rounded-full text-sm font-medium mb-4">
              Currency & Value System
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What Is <span className="gradient-text">IGL</span>?
            </h2>
            
            <div className="space-y-6 text-gray-600">
              <p className="text-lg">
                IGL (Incipit Global Ledger) is the native credit-money that powers all transactions within our ecosystem, designed specifically for intellectual property monetization.
              </p>
              
              <div className="space-y-4">
                {iglFeatures.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-igl-purple/10 flex items-center justify-center">
                      {React.cloneElement(feature.icon, { className: 'h-5 w-5 text-igl-purple' })}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-6">
                <Button className="btn-primary flex items-center gap-2">
                  Use IGL to Build Your Brand Economy
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsIgl;
