import React, { useState } from "react";
import { ArrowRight, Search, Filter, MapPin, Briefcase, Image, Star, MoreHorizontal, Verified, Share2, BookmarkPlus, ThumbsUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  HoverCard, 
  HoverCardContent, 
  HoverCardTrigger 
} from "@/components/ui/hover-card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import RequestPartnershipModal from "@/components/RequestPartnershipModal";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

// Sample data - would come from an API in a real app
const ipsData = [
  {
    id: "ip-001",
    name: "Tech Innovations Corp",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    category: "Business IP",
    isVerified: true,
    location: "San Francisco, USA",
    type: "Business",
    subCategory: "Tech",
    marketValue: "$1.2M",
    description: "Leading technology company specializing in AI-driven solutions.",
    bookmarks: 42,
    shares: 28
  },
  {
    id: "ip-002",
    name: "Gaming Universe",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=80",
    category: "Creative Asset IP",
    isVerified: true,
    location: "Tokyo, Japan",
    type: "Creative",
    subCategory: "Gaming",
    marketValue: "$3.7M",
    description: "Revolutionary gaming IP with cross-platform capabilities.",
    bookmarks: 128,
    shares: 97
  },
  {
    id: "ip-003",
    name: "Fashion Forward",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80",
    category: "Creative Asset IP",
    isVerified: false,
    location: "Paris, France",
    type: "Creative",
    subCategory: "Fashion",
    marketValue: "$850K",
    description: "Cutting-edge fashion design studio with multiple award-winning collections.",
    bookmarks: 64,
    shares: 41
  },
  {
    id: "ip-004",
    name: "Wellness Retreat",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    category: "Business IP",
    isVerified: true,
    location: "Bali, Indonesia",
    type: "Business",
    subCategory: "Wellness",
    marketValue: "$2.5M",
    description: "Holistic wellness brand with global recognition and franchising opportunities.",
    bookmarks: 75,
    shares: 52
  },
  {
    id: "ip-005",
    name: "Celebrity Brand Co",
    image: "https://images.unsplash.com/photo-1594434533760-02e0f3faaa68?auto=format&fit=crop&w=800&q=80",
    category: "Business IP",
    isVerified: true,
    location: "Los Angeles, USA",
    type: "Creative",
    subCategory: "Celebrities & Sports Stars",
    marketValue: "$7.2M",
    description: "Celebrity-endorsed product line with international distribution.",
    bookmarks: 203,
    shares: 187
  },
  {
    id: "ip-006",
    name: "Automotive Design Masters",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
    category: "Creative Asset IP",
    isVerified: true,
    location: "Munich, Germany",
    type: "Creative",
    subCategory: "Automotive",
    marketValue: "$5.4M",
    description: "Award-winning automotive design studio specializing in concept vehicles.",
    bookmarks: 91,
    shares: 68
  },
];

// Categories for filtering
const categories = [
  "All Categories",
  "Art & Design",
  "Automotive",
  "Celebrities & Sports Stars",
  "Fashion",
  "Gaming",
  "Wellness",
  "Tech",
];

// Locations for filtering
const locations = [
  "All Locations",
  "San Francisco, USA",
  "Tokyo, Japan",
  "Paris, France",
  "Bali, Indonesia",
  "Los Angeles, USA",
  "Munich, Germany",
];

const LiveIPs = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [partnershipModalOpen, setPartnershipModalOpen] = useState(false);
  const [selectedIP, setSelectedIP] = useState<any>(null);
  const [displayedIPs, setDisplayedIPs] = useState(ipsData);
  const [bookmarkedIPs, setBookmarkedIPs] = useState<string[]>([]);
  const [sharedIPs, setSharedIPs] = useState<string[]>([]);
  const navigate = useNavigate();

  // Apply filters
  React.useEffect(() => {
    let filtered = ipsData;
    
    // Filter by tab (type)
    if (activeTab === "business") {
      filtered = filtered.filter(ip => ip.type === "Business");
    } else if (activeTab === "creative") {
      filtered = filtered.filter(ip => ip.type === "Creative");
    }
    
    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(ip => 
        ip.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        ip.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Filter by category
    if (selectedCategory !== "All Categories") {
      filtered = filtered.filter(ip => ip.subCategory === selectedCategory);
    }
    
    // Filter by location
    if (selectedLocation !== "All Locations") {
      filtered = filtered.filter(ip => ip.location === selectedLocation);
    }
    
    setDisplayedIPs(filtered);
  }, [activeTab, searchQuery, selectedCategory, selectedLocation]);

  const handleRequestPartnership = (ip: any) => {
    setSelectedIP(ip);
    setPartnershipModalOpen(true);
  };

  const handleBookmark = (ip: any) => {
    if (!bookmarkedIPs.includes(ip.id)) {
      setBookmarkedIPs([...bookmarkedIPs, ip.id]);
      // Update the displayed IP with +1 bookmark
      setDisplayedIPs(prev =>
        prev.map(displayedIp => 
          displayedIp.id === ip.id 
            ? { ...displayedIp, bookmarks: displayedIp.bookmarks + 1 } 
            : displayedIp
        )
      );
      // Show reward notification
      toast({
        title: "IP Bookmarked",
        description: `You earned 30 IGL tokens for bookmarking ${ip.name}.`,
      });
    } else {
      setBookmarkedIPs(bookmarkedIPs.filter(id => id !== ip.id));
      // Update the displayed IP with -1 bookmark
      setDisplayedIPs(prev =>
        prev.map(displayedIp => 
          displayedIp.id === ip.id 
            ? { ...displayedIp, bookmarks: displayedIp.bookmarks - 1 } 
            : displayedIp
        )
      );
    }
  };

  const handleShare = (ip: any, platform: string) => {
    if (!sharedIPs.includes(ip.id)) {
      setSharedIPs([...sharedIPs, ip.id]);
      // Update the displayed IP with +1 share
      setDisplayedIPs(prev =>
        prev.map(displayedIp => 
          displayedIp.id === ip.id 
            ? { ...displayedIp, shares: displayedIp.shares + 1 } 
            : displayedIp
        )
      );
    }
    
    // Show reward notification
    toast({
      title: `Shared on ${platform}!`,
      description: `You earned 50 IGL tokens for sharing ${ip.name} on ${platform}.`,
    });
  };

  const handleDownloadCertificate = (ip: any) => {
    toast({
      title: "Downloading Certificate",
      description: `The certificate for ${ip.name} is being downloaded.`,
    });
  };

  const handleViewIPProfile = (ip: any) => {
    navigate(`/dashboard/ip-profile/${ip.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 py-12">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Explore Live IPs</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
              Discover and connect with verified intellectual properties available for licensing, partnerships, and collaborations.
            </p>
          </div>
        </div>
        
        {/* Filter Section */}
        <div className="sticky top-16 z-10 bg-white border-b shadow-sm py-4">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
                <TabsList>
                  <TabsTrigger value="all">All IPs</TabsTrigger>
                  <TabsTrigger value="business">Business IP</TabsTrigger>
                  <TabsTrigger value="creative">Creative Asset IP</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <div className="flex flex-1 gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <Input
                    className="pl-10"
                    placeholder="Search IPs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Filter size={18} />
                      <span className="hidden md:inline">Category</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {categories.map((category) => (
                      <DropdownMenuItem 
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={selectedCategory === category ? "bg-igl-purple/10" : ""}
                      >
                        {category}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2">
                      <MapPin size={18} />
                      <span className="hidden md:inline">Location</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {locations.map((location) => (
                      <DropdownMenuItem 
                        key={location}
                        onClick={() => setSelectedLocation(location)}
                        className={selectedLocation === location ? "bg-igl-purple/10" : ""}
                      >
                        {location}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </div>
        
        {/* IP Cards Grid */}
        <div className="container mx-auto px-4 md:px-6 py-8">
          {displayedIPs.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No IPs found matching your criteria.</p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All Categories");
                  setSelectedLocation("All Locations");
                  setActiveTab("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedIPs.map((ip) => (
                <div key={ip.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <AspectRatio ratio={16/9}>
                      <img 
                        src={ip.image} 
                        alt={ip.name} 
                        className="object-cover w-full h-full" 
                      />
                    </AspectRatio>
                    <div className="absolute top-3 left-3">
                      <Badge variant="outline" className="bg-white/90">
                        {ip.type === "Business" ? (
                          <Briefcase className="mr-1 h-3 w-3" />
                        ) : (
                          <Image className="mr-1 h-3 w-3" />
                        )}
                        {ip.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg flex items-center">
                          {ip.name}
                          {ip.isVerified && (
                            <Verified className="ml-1 h-4 w-4 text-blue-500" />
                          )}
                        </h3>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <MapPin size={14} />
                          {ip.location}
                        </p>
                      </div>
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-48">
                          <div className="space-y-2">
                            <Button 
                              variant="ghost" 
                              className="w-full justify-start text-sm"
                              onClick={() => handleViewIPProfile(ip)}
                            >
                              View Profile
                            </Button>
                            <Button 
                              variant="ghost" 
                              className="w-full justify-start text-sm"
                              onClick={() => toast({
                                title: "Market Value",
                                description: `${ip.name} is valued at ${ip.marketValue}`,
                              })}
                            >
                              Market Value: {ip.marketValue}
                            </Button>
                            <Button 
                              variant="ghost" 
                              className="w-full justify-start text-sm"
                              onClick={() => handleDownloadCertificate(ip)}
                            >
                              Download Certificate
                            </Button>
                          </div>
                        </HoverCardContent>
                      </HoverCard>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{ip.description}</p>
                    
                    <div className="flex justify-between items-center mb-3">
                      <Badge variant="secondary" className="bg-igl-purple/10 text-igl-purple">
                        {ip.subCategory}
                      </Badge>
                    </div>

                    {/* Social engagement section */}
                    <div className="flex justify-between items-center border-t pt-3">
                      <div className="flex space-x-1">
                        {/* Bookmark button with count */}
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className={`flex items-center gap-1 px-2 ${bookmarkedIPs.includes(ip.id) ? 'text-igl-purple' : ''}`}
                                onClick={() => handleBookmark(ip)}
                              >
                                <BookmarkPlus size={18} className={bookmarkedIPs.includes(ip.id) ? 'fill-igl-purple' : ''} />
                                <span>{ip.bookmarks}</span>
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Bookmark this IP</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        {/* Share dropdown with count */}
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button 
                                    variant="ghost" 
                                    size="sm"
                                    className="flex items-center gap-1 px-2"
                                  >
                                    <Share2 size={18} />
                                    <span>{ip.shares}</span>
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                  <DropdownMenuItem onClick={() => handleShare(ip, "LinkedIn")}>
                                    LinkedIn
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare(ip, "X / Twitter")}>
                                    X / Twitter
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare(ip, "WeChat")}>
                                    WeChat
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare(ip, "Instagram")}>
                                    Instagram
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare(ip, "TikTok")}>
                                    TikTok
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleShare(ip, "WhatsApp")}>
                                    WhatsApp
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TooltipTrigger>
                            <TooltipContent>Share this IP</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                      
                      <Button 
                        size="sm" 
                        className="bg-igl-purple text-white hover:bg-igl-purple/90"
                        onClick={() => handleRequestPartnership(ip)}
                      >
                        Request Partnership
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
      
      <RequestPartnershipModal
        isOpen={partnershipModalOpen}
        onClose={() => setPartnershipModalOpen(false)}
        ip={selectedIP}
      />
    </div>
  );
};

export default LiveIPs;
