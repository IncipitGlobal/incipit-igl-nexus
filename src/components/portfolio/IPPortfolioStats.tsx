
import React from "react";
import { TrendingUp, DollarSign, Star, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Asset {
  value: string;
  revenue: string;
  rating: number;
  views: number;
  status: string;
}

interface IPPortfolioStatsProps {
  assets: Asset[];
}

const IPPortfolioStats: React.FC<IPPortfolioStatsProps> = ({ assets }) => {
  // Calculate total value
  const totalValue = assets.reduce((sum, asset) => {
    const value = parseFloat(asset.value.replace(/[$MK,]/g, ""));
    const multiplier = asset.value.includes("M") ? 1000000 : asset.value.includes("K") ? 1000 : 1;
    return sum + (value * multiplier);
  }, 0);
  
  // Calculate total revenue
  const totalRevenue = assets.reduce((sum, asset) => {
    const revenue = parseFloat(asset.revenue.replace(/[$MK,]/g, ""));
    const multiplier = asset.revenue.includes("M") ? 1000000 : asset.revenue.includes("K") ? 1000 : 1;
    return sum + (revenue * multiplier);
  }, 0);
  
  // Calculate average rating
  const avgRating = assets.reduce((sum, asset) => sum + asset.rating, 0) / assets.length;
  
  // Calculate total views
  const totalViews = assets.reduce((sum, asset) => sum + asset.views, 0);
  
  // Calculate active assets percentage
  const activeAssets = assets.filter(asset => asset.status === "Active").length;
  const activePercentage = (activeAssets / assets.length) * 100;

  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value}`;
  };

  const formatViews = (views: number) => {
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  return (
    <section className="py-12 -mt-6 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{formatValue(totalValue)}</div>
                  <div className="text-sm text-gray-600">Total Portfolio Value</div>
                </div>
              </div>
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+12% this quarter</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{formatValue(totalRevenue)}</div>
                  <div className="text-sm text-gray-600">Annual Revenue</div>
                </div>
              </div>
              <div className="flex items-center text-blue-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+28% year over year</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{avgRating.toFixed(1)}</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
              </div>
              <div className="flex items-center text-yellow-600">
                <Star className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">{activePercentage.toFixed(0)}% assets active</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-full">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{formatViews(totalViews)}</div>
                  <div className="text-sm text-gray-600">Total Views</div>
                </div>
              </div>
              <div className="flex items-center text-purple-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">+45% engagement</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default IPPortfolioStats;
