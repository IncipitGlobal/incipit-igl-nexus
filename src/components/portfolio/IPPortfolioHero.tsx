
import React from "react";
import { TrendingUp, Award, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const IPPortfolioHero = () => {
  return (
    <section className="relative pt-24 pb-12 bg-gradient-primary text-primary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-secondary/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at center, hsl(var(--primary-foreground) / 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Award className="h-4 w-4 text-chart-3" />
            <span className="text-sm font-medium">Premium IP Portfolio</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Our
            <span className="bg-gradient-to-r from-chart-2 to-primary-glow bg-clip-text text-transparent"> Intellectual Property </span>
            Portfolio
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive collection of patents, trademarks, copyrights, and trade secrets. 
            Each asset represents innovation, creativity, and strategic value.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-4">
              <TrendingUp className="mr-2 h-5 w-5" />
              View Portfolio Analytics
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-4">
              <Users className="mr-2 h-5 w-5" />
              Partner With Us
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-chart-2 mb-1">50+</div>
              <div className="text-sm text-primary-foreground/80">IP Assets</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-chart-4 mb-1">$12M+</div>
              <div className="text-sm text-primary-foreground/80">Total Value</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-chart-3 mb-1">25+</div>
              <div className="text-sm text-primary-foreground/80">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-glow mb-1">95%</div>
              <div className="text-sm text-primary-foreground/80">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IPPortfolioHero;
