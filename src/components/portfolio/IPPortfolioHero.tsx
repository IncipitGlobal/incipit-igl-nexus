
import React from "react";
import { TrendingUp, Award, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const IPPortfolioHero = () => {
  return (
    <section className="relative pt-24 pb-12 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M30 0l30 30-30 30L0 30z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-10"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Award className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-medium">Premium IP Portfolio</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Our
            <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent"> Intellectual Property </span>
            Portfolio
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive collection of patents, trademarks, copyrights, and trade secrets. 
            Each asset represents innovation, creativity, and strategic value.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 text-lg px-8 py-4">
              <TrendingUp className="mr-2 h-5 w-5" />
              View Portfolio Analytics
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-4">
              <Users className="mr-2 h-5 w-5" />
              Partner With Us
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-300 mb-1">50+</div>
              <div className="text-sm text-blue-200">IP Assets</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">$12M+</div>
              <div className="text-sm text-blue-200">Total Value</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-1">25+</div>
              <div className="text-sm text-blue-200">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-1">95%</div>
              <div className="text-sm text-blue-200">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IPPortfolioHero;
