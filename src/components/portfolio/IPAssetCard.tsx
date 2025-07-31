
import React from "react";
import { Star, Eye, Share2, Download, TrendingUp, Users, Calendar, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Asset {
  id: string;
  title: string;
  category: string;
  type: string;
  status: string;
  value: string;
  roi: string;
  image: string;
  description: string;
  tags: string[];
  licensees: number;
  revenue: string;
  expiry: string;
  rating: number;
  views: number;
  shares: number;
}

interface IPAssetCardProps {
  asset: Asset;
  viewMode: "grid" | "list";
  onDownload?: (asset: Asset) => void;
}

const IPAssetCard: React.FC<IPAssetCardProps> = ({ asset, viewMode, onDownload }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Confidential":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Patent":
        return <Shield className="h-4 w-4" />;
      case "Trademark":
        return <Star className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  if (viewMode === "list") {
    return (
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-64 h-48 md:h-auto relative overflow-hidden">
              <img 
                src={asset.image} 
                alt={asset.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <Badge className={`${getStatusColor(asset.status)} flex items-center gap-1`}>
                  {getTypeIcon(asset.type)}
                  {asset.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                      {asset.title}
                    </h3>
                    <p className="text-gray-600 mb-3">{asset.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-green-600">{asset.value}</div>
                    <div className="text-sm text-gray-500">Est. Value</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="outline">{asset.category}</Badge>
                  <Badge variant="outline">{asset.type}</Badge>
                  {asset.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-1" />
                    {asset.licensees} licensees
                  </div>
                  <div className="flex items-center text-gray-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    {asset.revenue} revenue
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Eye className="h-4 w-4 mr-1" />
                    {asset.views} views
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" />
                    {asset.rating}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>View Details</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Share</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          onClick={() => onDownload?.(asset)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Download</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  License Now
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <img 
            src={asset.image} 
            alt={asset.title}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="absolute top-3 left-3">
            <Badge className={`${getStatusColor(asset.status)} flex items-center gap-1`}>
              {getTypeIcon(asset.type)}
              {asset.status}
            </Badge>
          </div>
          
          <div className="absolute top-3 right-3 flex gap-2">
            <Badge variant="secondary" className="bg-white/90 text-gray-700">
              {asset.category}
            </Badge>
          </div>
          
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <div className="flex gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>View Details</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors cursor-pointer line-clamp-2">
              {asset.title}
            </h3>
            <div className="text-right ml-2">
              <div className="text-lg font-bold text-green-600">{asset.value}</div>
              <div className="text-xs text-gray-500">Value</div>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{asset.description}</p>
          
          <div className="flex flex-wrap gap-1 mb-4">
            {asset.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {asset.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{asset.tags.length - 3}
              </Badge>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-4 text-xs text-gray-600">
            <div className="flex items-center">
              <Users className="h-3 w-3 mr-1" />
              {asset.licensees} licensees
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              {asset.roi}
            </div>
            <div className="flex items-center">
              <Eye className="h-3 w-3 mr-1" />
              {asset.views}
            </div>
            <div className="flex items-center">
              <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
              {asset.rating}
            </div>
          </div>
          
          <Button 
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
          >
            License This IP
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default IPAssetCard;
