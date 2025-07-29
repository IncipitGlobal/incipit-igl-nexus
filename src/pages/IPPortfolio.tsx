
import React, { useState } from "react";
import { Search, Filter, Grid3X3, List, Star, Eye, Share2, Download, TrendingUp, Award, Globe, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IPPortfolioHero from "@/components/portfolio/IPPortfolioHero";
import IPPortfolioStats from "@/components/portfolio/IPPortfolioStats";
import IPAssetCard from "@/components/portfolio/IPAssetCard";
import IPPortfolioFilters from "@/components/portfolio/IPPortfolioFilters";

// Mock data for IP assets
const portfolioAssets = [
  {
    id: "1",
    title: "Revolutionary AI Algorithm",
    category: "Technology",
    type: "Patent",
    status: "Active",
    value: "$2.5M",
    roi: "+34%",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    description: "Advanced machine learning algorithm for predictive analytics",
    tags: ["AI", "Machine Learning", "Analytics"],
    licensees: 12,
    revenue: "$450K",
    expiry: "2034",
    rating: 4.8,
    views: 1247,
    shares: 89
  },
  {
    id: "2",
    title: "Sustainable Packaging Design",
    category: "Design",
    type: "Design Patent",
    status: "Active",
    value: "$850K",
    roi: "+28%",
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=800&q=80",
    description: "Eco-friendly packaging solution for consumer goods",
    tags: ["Sustainability", "Packaging", "Design"],
    licensees: 8,
    revenue: "$180K",
    expiry: "2029",
    rating: 4.6,
    views: 892,
    shares: 45
  },
  {
    id: "3",
    title: "InciPit Global Brand",
    category: "Branding",
    type: "Trademark",
    status: "Active",
    value: "$1.8M",
    roi: "+52%",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80",
    description: "Comprehensive brand identity and trademark portfolio",
    tags: ["Brand", "Identity", "Global"],
    licensees: 6,
    revenue: "$320K",
    expiry: "Renewable",
    rating: 4.9,
    views: 2156,
    shares: 127
  },
  {
    id: "4",
    title: "Quantum Computing Framework",
    category: "Technology",
    type: "Trade Secret",
    status: "Confidential",
    value: "$4.2M",
    roi: "+67%",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    description: "Proprietary quantum computing optimization framework",
    tags: ["Quantum", "Computing", "Framework"],
    licensees: 3,
    revenue: "$680K",
    expiry: "Indefinite",
    rating: 5.0,
    views: 1834,
    shares: 203
  },
  {
    id: "5",
    title: "Wellness App Interface",
    category: "Digital",
    type: "Copyright",
    status: "Active",
    value: "$650K",
    roi: "+19%",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    description: "Award-winning mobile app interface for wellness tracking",
    tags: ["UI/UX", "Mobile", "Wellness"],
    licensees: 15,
    revenue: "$125K",
    expiry: "2075",
    rating: 4.4,
    views: 756,
    shares: 34
  },
  {
    id: "6",
    title: "Blockchain Security Protocol",
    category: "Technology",
    type: "Patent",
    status: "Pending",
    value: "$3.1M",
    roi: "Projected +45%",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
    description: "Next-generation blockchain security and encryption protocol",
    tags: ["Blockchain", "Security", "Encryption"],
    licensees: 0,
    revenue: "$0",
    expiry: "2039",
    rating: 4.7,
    views: 1123,
    shares: 67
  }
];

const IPPortfolio = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("value");
  const [filteredAssets, setFilteredAssets] = useState(portfolioAssets);

  // Filter and sort logic
  React.useEffect(() => {
    let filtered = portfolioAssets;
    
    if (searchQuery) {
      filtered = filtered.filter(asset => 
        asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    if (selectedCategory !== "all") {
      filtered = filtered.filter(asset => asset.category === selectedCategory);
    }
    
    if (selectedType !== "all") {
      filtered = filtered.filter(asset => asset.type === selectedType);
    }
    
    // Sort assets
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "value":
          return parseFloat(b.value.replace(/[$MK,]/g, "")) - parseFloat(a.value.replace(/[$MK,]/g, ""));
        case "revenue":
          return parseFloat(b.revenue.replace(/[$MK,]/g, "")) - parseFloat(a.revenue.replace(/[$MK,]/g, ""));
        case "rating":
          return b.rating - a.rating;
        case "views":
          return b.views - a.views;
        default:
          return 0;
      }
    });
    
    setFilteredAssets(filtered);
  }, [searchQuery, selectedCategory, selectedType, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      
      {/* Hero Section */}
      <IPPortfolioHero />
      
      {/* Stats Section */}
      <IPPortfolioStats assets={portfolioAssets} />
      
      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search IP assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex gap-3 items-center">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Technology">Technology</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Branding">Branding</SelectItem>
                  <SelectItem value="Digital">Digital</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Patent">Patent</SelectItem>
                  <SelectItem value="Trademark">Trademark</SelectItem>
                  <SelectItem value="Copyright">Copyright</SelectItem>
                  <SelectItem value="Design Patent">Design Patent</SelectItem>
                  <SelectItem value="Trade Secret">Trade Secret</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="value">Value</SelectItem>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="views">Views</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex bg-gray-100 rounded-lg p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="h-8 w-8 p-0"
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="h-8 w-8 p-0"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Results Summary */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredAssets.length} of {portfolioAssets.length} IP assets
          </p>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              {portfolioAssets.filter(a => a.status === "Active").length} Active
            </Badge>
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
              {portfolioAssets.filter(a => a.status === "Pending").length} Pending
            </Badge>
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              {portfolioAssets.filter(a => a.status === "Confidential").length} Confidential
            </Badge>
          </div>
        </div>
        
        {/* IP Assets Grid/List */}
        <div className={viewMode === "grid" ? 
          "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : 
          "space-y-4"
        }>
          {filteredAssets.map((asset) => (
            <IPAssetCard 
              key={asset.id} 
              asset={asset} 
              viewMode={viewMode}
            />
          ))}
        </div>
        
        {filteredAssets.length === 0 && (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No assets found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or filters to find what you're looking for.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedType("all");
                }}
                variant="outline"
              >
                Clear filters
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default IPPortfolio;
