
import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const dashboardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Animation for the dashboard card
    const element = dashboardRef.current;
    if (!element) return;
    
    const animateDashboard = () => {
      let position = 0;
      
      const animate = () => {
        position += 0.05;
        const yOffset = Math.sin(position) * 8; // Gentle floating effect
        
        if (element) {
          element.style.transform = `translateY(${yOffset}px)`;
        }
        
        requestAnimationFrame(animate);
      };
      
      animate();
    };
    
    animateDashboard();
  }, []);

  return (
    <section className="hero-gradient relative min-h-screen flex items-center pt-16">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-10 w-72 h-72 bg-igl-blue rounded-full opacity-10 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-igl-purple rounded-full opacity-10 animate-pulse-slow"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white space-y-6 max-w-lg opacity-0 animate-fade-in">
            <h1 className="font-bold leading-tight">
              Monetize Intellectual Property at Scale with{" "}
              <span className="bg-gradient-to-r from-white to-igl-pink bg-clip-text text-transparent">
                AI + IGL
              </span>
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              Register, license, tokenize, and earn with the power of federated tools and IGL credit-money.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                className="btn-primary flex items-center gap-2 text-base"
                size="lg"
              >
                Sign Up and Get 1000 Free IGL
                <ArrowRight size={18} />
              </Button>
              
              <Button 
                variant="default"
                className="bg-igl-purple text-white hover:bg-igl-purple-dark text-base"
                size="lg"
                onClick={() => window.location.href = "/live-ips"}
              >
                Explore Live IPs
              </Button>
            </div>
            
            <div className="pt-4">
              <div className="flex space-x-2 items-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-white/90 to-white/30 flex items-center justify-center text-xs border border-white/20"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <p className="text-sm opacity-80">
                  Trusted by 10,000+ IP owners globally
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative opacity-0 animate-fade-in delay-2">
            <div ref={dashboardRef} className="glass-card p-6 md:p-10 relative overflow-hidden transition-all duration-500">
              <div className="absolute top-0 right-0 bg-gradient-to-bl from-igl-purple/20 to-transparent w-40 h-40 rounded-bl-full"></div>
              
              {/* Pulsing glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-igl-purple/5 to-igl-blue/5 animate-pulse opacity-70 rounded-lg"></div>
              
              <h3 className="text-2xl font-bold mb-4 relative">Your IP Monetization Dashboard</h3>
              
              <div className="space-y-4 relative">
                <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Current IGL Balance</span>
                    <span className="font-bold text-igl-purple">1,000 IGL</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Registered IP</div>
                    <div className="font-bold text-lg">7</div>
                  </div>
                  <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Active Licenses</div>
                    <div className="font-bold text-lg">3</div>
                  </div>
                  <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Tokenized Items</div>
                    <div className="font-bold text-lg">12</div>
                  </div>
                  <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Royalty Income</div>
                    <div className="font-bold text-lg">5,430 IGL</div>
                  </div>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-igl-purple to-igl-blue text-white">
                  Register New IP
                </Button>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-5 -right-5 bg-igl-orange text-white py-1 px-4 rounded-full shadow-lg text-sm font-medium animate-float">
              AI-Powered
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
