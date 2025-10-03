
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  BookmarkPlus, 
  BookmarkX, 
  ExternalLink, 
  Search, 
  Filter,
  ThumbsUp, 
  Share2, 
  TrendingUp, 
  MessageSquare 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import IPAIIntelligence from "./IPAIIntelligence";
import RequestPartnershipModal from "@/components/RequestPartnershipModal";
import { ProductDetailsModal } from "@/components/modals/ProductDetailsModal";
import { EventDetailsModal } from "@/components/modals/EventDetailsModal";
import { IPComparisonModal } from "@/components/modals/IPComparisonModal";

// Sample data for the IP - in a real app, this would come from an API call
const ipData = {
  id: "ip-001",
  name: "Diamond Wedding Band",
  image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
  description: "This is a unique ring design featuring a minimalist band with ethically sourced diamonds. The design showcases modern elegance with timeless appeal, suitable for weddings and special occasions.",
  category: "Creative Asset IP",
  isVerified: true,
  location: "Milan, Italy",
  owner: "Luxury Designs Inc.",
  type: "Creative",
  subCategory: "Jewelry",
  tags: ["Art & Design", "Clothing & Jewelry", "Fashion Accessories"],
  marketValue: "$1.2M",
  bookmarks: 42,
  shares: 28,
  isBookmarked: false
};

// Sample data for catalog assets
const catalogAssets = [
  {
    id: "asset-001",
    name: "Ring Front View",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    type: "Product Photo",
    category: "Photography"
  },
  {
    id: "asset-002",
    name: "Ring Side View",
    image: "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=800&q=80",
    type: "Product Photo",
    category: "Photography"
  },
  {
    id: "asset-003",
    name: "Ring CAD Model",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80",
    type: "3D Model",
    category: "Design"
  },
  {
    id: "asset-004",
    name: "Ring Technical Drawing",
    image: "https://images.unsplash.com/photo-1544991936-9464fa9ad4a5?auto=format&fit=crop&w=800&q=80",
    type: "Technical Document",
    category: "Design"
  }
];

// Sample data for licensed products
const licensedProducts = [
  {
    id: "product-001",
    name: "Wedding Collection Ring Set",
    image: "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=800&q=80",
    licensee: "Elegance Jewelry Co.",
    releaseDate: "2024-10-15",
    markets: ["North America", "Europe"],
    sales: "$320,000"
  },
  {
    id: "product-002",
    name: "Premium Gift Box Edition",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    licensee: "Luxury Box Designs",
    releaseDate: "2024-11-01",
    markets: ["Asia", "Middle East"],
    sales: "$175,000"
  }
];

// Sample data for events
const events = [
  {
    id: "event-001",
    name: "Milan Jewelry Expo 2025",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    date: "2025-06-15",
    location: "Milan Convention Center",
    description: "Featuring the complete Diamond Wedding Band collection"
  },
  {
    id: "event-002",
    name: "Paris Fashion Week Showcase",
    image: "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=800&q=80",
    date: "2025-09-22",
    location: "Grand Palais, Paris",
    description: "Special showcase of jewelry integrated with high fashion"
  }
];

// Sample data for related IPs
const relatedIPs = [
  {
    id: "rel-ip-001",
    name: "DeGlass Crystal Collection",
    image: "https://images.unsplash.com/photo-1617038260897-43413db19020?auto=format&fit=crop&w=800&q=80",
    tags: ["Art & Design", "Home Decor"],
    bookmarks: 38
  },
  {
    id: "rel-ip-002",
    name: "Luminous Pendant Series",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80",
    tags: ["Clothing & Jewelry", "Fashion Accessories"],
    bookmarks: 56
  },
  {
    id: "rel-ip-003",
    name: "Silver Weave Pattern",
    image: "https://images.unsplash.com/photo-1598560917505-59c995ff29ac?auto=format&fit=crop&w=800&q=80",
    tags: ["Art & Design", "Textiles"],
    bookmarks: 24
  }
];

const IPProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useUser();
  
  const [activeTab, setActiveTab] = useState("catalog");
  const [showAIIntelligence, setShowAIIntelligence] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(ipData.isBookmarked);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  // Modal states
  const [showPartnershipModal, setShowPartnershipModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  // Filter catalog assets based on search and filters
  const filteredAssets = catalogAssets.filter(asset => {
    const matchesSearch = searchQuery === "" || 
      asset.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || asset.type === selectedType;
    const matchesCategory = selectedCategory === "all" || asset.category === selectedCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  const handleBookmark = () => {
    if (user) {
      setIsBookmarked(!isBookmarked);
      toast({
        title: isBookmarked ? "Removed from bookmarks" : "Added to bookmarks",
        description: isBookmarked 
          ? `${ipData.name} has been removed from your bookmarks.` 
          : `${ipData.name} has been added to your bookmarks.`,
      });
      
      // In a real app, you would call an API to update the bookmark status
    } else {
      toast({
        variant: "destructive",
        title: "Authentication Required",
        description: "Please sign in to bookmark IPs.",
      });
    }
  };

  const handleRequestPartnership = () => {
    setShowPartnershipModal(true);
  };

  const handleViewProductDetails = (product: any) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleViewEventDetails = (event: any) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const handleIPComparison = () => {
    setShowComparisonModal(true);
  };

  const handleShowAIIntelligence = () => {
    setShowAIIntelligence(true);
  };

  const handleLoadRelatedIP = (relatedId: string) => {
    // In a real app, you would navigate to the related IP's profile
    toast({
      title: "Loading Related IP",
      description: `Loading details for related IP.`,
    });
  };

  const handleShare = (platform: string) => {
    toast({
      title: `Shared on ${platform}`,
      description: `${ipData.name} has been shared on ${platform}.`,
    });
  };

  // If showing AI Intelligence page
  if (showAIIntelligence) {
    return <IPAIIntelligence ip={ipData} onBack={() => setShowAIIntelligence(false)} />;
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Panel - IP Identity & Action */}
      <div className="w-full lg:w-1/4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-24">
          <div className="mb-4">
            <AspectRatio ratio={1}>
              <img 
                src={ipData.image} 
                alt={ipData.name} 
                className="rounded-lg object-cover w-full h-full"
              />
            </AspectRatio>
          </div>
          
          <h1 className="text-2xl font-bold mb-2">{ipData.name}</h1>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {ipData.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="bg-igl-purple/10 text-igl-purple">
                {tag}
              </Badge>
            ))}
          </div>
          
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
            Owner: {ipData.owner}
          </p>
          
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Location: {ipData.location}
          </p>
          
          <div className="space-y-3">
            <Button 
              className="w-full bg-igl-purple hover:bg-igl-purple/90"
              onClick={handleRequestPartnership}
            >
              Request Partnership
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full border-igl-purple text-igl-purple hover:bg-igl-purple/10"
              onClick={handleShowAIIntelligence}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              IP AI Intelligence
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full border-blue-500 text-blue-600 hover:bg-blue-50"
              onClick={handleIPComparison}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              IP Comparison
            </Button>
          </div>
        </div>
      </div>
      
      {/* Center Panel - IP Description & Tabs */}
      <div className="w-full lg:w-2/4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold">Description</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className={isBookmarked ? "text-igl-purple" : ""}
              onClick={handleBookmark}
            >
              {isBookmarked ? (
                <BookmarkX className="h-5 w-5 mr-1" />
              ) : (
                <BookmarkPlus className="h-5 w-5 mr-1" />
              )}
              {isBookmarked ? "Remove Bookmark" : "Add Bookmark"}
            </Button>
          </div>
          
          <p className="text-gray-600 dark:text-gray-300 mb-4">{ipData.description}</p>
          
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
            <span>Market Value: {ipData.marketValue}</span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <BookmarkPlus className="h-4 w-4 mr-1" />
                {ipData.bookmarks}
              </span>
              <span className="flex items-center">
                <Share2 className="h-4 w-4 mr-1" />
                {ipData.shares}
              </span>
            </div>
          </div>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="catalog">IP Catalog</TabsTrigger>
            <TabsTrigger value="products">Licensed Products</TabsTrigger>
            <TabsTrigger value="events">Event Hub</TabsTrigger>
          </TabsList>
          
          <TabsContent value="catalog" className="py-4">
            <div className="flex flex-col md:flex-row gap-4 mb-4 items-start md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  className="pl-10"
                  placeholder="Search assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Select IP Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Product Photo">Product Photo</SelectItem>
                  <SelectItem value="3D Model">3D Model</SelectItem>
                  <SelectItem value="Technical Document">Technical Document</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Photography">Photography</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {filteredAssets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {filteredAssets.map((asset) => (
                  <Card key={asset.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative">
                      <AspectRatio ratio={16/9}>
                        <img 
                          src={asset.image} 
                          alt={asset.name} 
                          className="object-cover w-full h-full" 
                        />
                      </AspectRatio>
                    </div>
                    
                    <CardContent className="p-4">
                      <h3 className="font-medium">{asset.name}</h3>
                      <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                        <span>{asset.type}</span>
                        <Badge variant="outline" className="bg-gray-100 dark:bg-gray-700">
                          {asset.category}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <Search className="mx-auto h-8 w-8 text-gray-400" />
                <h3 className="mt-2 text-gray-600 dark:text-gray-300">No assets found</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="products" className="py-4">
            <div className="grid grid-cols-1 gap-6">
              {licensedProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3">
                      <AspectRatio ratio={4/3}>
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="object-cover w-full h-full" 
                        />
                      </AspectRatio>
                    </div>
                    
                    <CardContent className="p-4 md:w-2/3">
                      <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                        <p><span className="font-medium">Licensee:</span> {product.licensee}</p>
                        <p><span className="font-medium">Release Date:</span> {new Date(product.releaseDate).toLocaleDateString()}</p>
                        <p><span className="font-medium">Markets:</span> {product.markets.join(", ")}</p>
                        <p><span className="font-medium">Sales:</span> {product.sales}</p>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewProductDetails(product)}
                        >
                          View Details
                          <ExternalLink className="ml-1 h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="events" className="py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {events.map((event) => (
                <Card key={event.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <AspectRatio ratio={16/9}>
                      <img 
                        src={event.image} 
                        alt={event.name} 
                        className="object-cover w-full h-full" 
                      />
                    </AspectRatio>
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-2">
                      <p className="text-sm font-medium">{new Date(event.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 className="font-medium text-lg mb-1">{event.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{event.location}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{event.description}</p>
                    <div className="mt-4 flex justify-end">
                      <Button variant="outline" size="sm">
                        Event Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Right Sidebar - Related IPs */}
      <div className="w-full lg:w-1/4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-24">
          <h3 className="font-semibold text-lg mb-4">Related IPs</h3>
          
          <div className="space-y-4">
            {relatedIPs.map((relatedIP) => (
              <div 
                key={relatedIP.id} 
                className="flex items-start gap-3 pb-4 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded-md transition-colors"
                onClick={() => handleLoadRelatedIP(relatedIP.id)}
              >
                <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden">
                  <img 
                    src={relatedIP.image} 
                    alt={relatedIP.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{relatedIP.name}</h4>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {relatedIP.tags.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs px-1 py-0">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center mt-1 text-xs text-gray-500">
                    <BookmarkPlus className="h-3 w-3 mr-1" />
                    {relatedIP.bookmarks}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="link" className="w-full mt-2 text-igl-purple">
            View More Related IPs
          </Button>
          
          <div className="mt-6 pt-4 border-t">
            <h4 className="font-medium mb-3 text-sm">Share This IP</h4>
            <div className="flex flex-wrap gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => handleShare("LinkedIn")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                      </svg>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share on LinkedIn</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => handleShare("Twitter")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-twitter-x" viewBox="0 0 16 16">
                        <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/>
                      </svg>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share on Twitter</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => handleShare("Facebook")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-facebook" viewBox="0 0 16 16">
                        <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
                      </svg>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share on Facebook</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => handleShare("Email")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-envelope" viewBox="0 0 16 16">
                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
                      </svg>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Share via Email</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
      </div>
      
      {/* Modals */}
      <RequestPartnershipModal 
        isOpen={showPartnershipModal}
        onClose={() => setShowPartnershipModal(false)}
        ip={ipData}
      />
      
      <ProductDetailsModal 
        isOpen={showProductModal}
        onClose={() => setShowProductModal(false)}
        product={selectedProduct}
      />
      
      <EventDetailsModal 
        isOpen={showEventModal}
        onClose={() => setShowEventModal(false)}
        event={selectedEvent}
      />
      
      {/* IP Comparison Modal */}
      <IPComparisonModal
        isOpen={showComparisonModal}
        onClose={() => setShowComparisonModal(false)}
        ipData={ipData}
      />
    </div>
  );
};

export default IPProfile;
