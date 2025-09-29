import React, { useState, useEffect } from "react";
import { ArrowRight, Search, Filter, MapPin, Briefcase, Image, MoreHorizontal, Verified, Share2, BookmarkPlus } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import { useNavigate } from "react-router-dom";
import { RequestPartnershipModal } from "@/components/modals/RequestPartnershipModal";
import { AddNewIPModal } from "@/components/modals/AddNewIPModal";

// Sample data - same as LiveIPs but we're reusing it in the dashboard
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

const IPCatalog = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [displayedIPs, setDisplayedIPs] = useState(ipsData);
  const [bookmarkedIPs, setBookmarkedIPs] = useState<string[]>([]);
  const [sharedIPs, setSharedIPs] = useState<string[]>([]);
  const [showPartnershipModal, setShowPartnershipModal] = useState(false);
  const [showAddIPModal, setShowAddIPModal] = useState(false);
  const [selectedIP, setSelectedIP] = useState<any>(null);
  const { toast } = useToast();
  const { user, updateIglBalance } = useUser();
  const navigate = useNavigate();

  // Apply filters
  useEffect(() => {
    let filtered = ipsData;
    
    // Filter by tab (type)
    if (activeTab === "business") {
      filtered = filtered.filter(ip => ip.type === "Business");
    } else if (activeTab === "creative") {
      filtered = filtered.filter(ip => ip.type === "Creative");
    } else if (activeTab === "trademarks") {
      filtered = filtered.filter(ip => ip.category === "Business IP" && ip.subCategory === "Brand Identity");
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
    setShowPartnershipModal(true);
  };

  const handleAddNewIP = () => {
    setShowAddIPModal(true);
  };

  const handleBookmark = (ip: any) => {
    if (user) {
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
        
        // Update IGL balance - add 30 tokens
        const newBalance = user.iglBalance + 30;
        updateIglBalance(newBalance);
        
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
    } else {
      toast({
        variant: "destructive",
        title: "Authentication Required",
        description: "Please sign in to bookmark IPs.",
      });
    }
  };

  const handleShare = (ip: any, platform: string) => {
    if (user) {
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
        
        // Update IGL balance - add 50 tokens
        const newBalance = user.iglBalance + 50;
        updateIglBalance(newBalance);
      }
      
      // Show reward notification
      toast({
        title: `Shared on ${platform}!`,
        description: `You earned 50 IGL tokens for sharing ${ip.name} on ${platform}.`,
      });
    } else {
      toast({
        variant: "destructive",
        title: "Authentication Required",
        description: "Please sign in to share IPs.",
      });
    }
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">IP Catalog</h1>
          <p className="text-gray-500">Explore and manage intellectual property assets</p>
        </div>
        <Button 
          className="bg-igl-purple hover:bg-igl-purple/90"
          onClick={handleAddNewIP}
        >
          Add New IP
        </Button>
      </div>
      
      {/* Filter Section */}
      <div className="sticky top-16 z-10 bg-white dark:bg-gray-900 py-4 border-b dark:border-gray-800 -mx-6 px-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
            <TabsList>
              <TabsTrigger value="all">All IPs</TabsTrigger>
              <TabsTrigger value="business">Business IP</TabsTrigger>
              <TabsTrigger value="creative">Creative Asset IP</TabsTrigger>
              <TabsTrigger value="trademarks">Trademarks</TabsTrigger>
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
      
      {/* IP Cards Grid */}
      <div className="py-2">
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
              <div key={ip.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100 dark:border-gray-700">
                <div className="relative">
                  <AspectRatio ratio={16/9}>
                    <img 
                      src={ip.image} 
                      alt={ip.name} 
                      className="object-cover w-full h-full" 
                    />
                  </AspectRatio>
                  <div className="absolute top-3 left-3">
                    <Badge variant="outline" className="bg-white/90 dark:bg-gray-800/90">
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
                      <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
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
                  
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{ip.description}</p>
                  
                  <div className="flex justify-between items-center mb-3">
                    <Badge variant="secondary" className="bg-igl-purple/10 text-igl-purple">
                      {ip.subCategory}
                    </Badge>
                  </div>

                  {/* Social engagement section */}
                  <div className="flex justify-between items-center border-t pt-3 dark:border-gray-700">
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

      {/* Modals */}
      <RequestPartnershipModal 
        isOpen={showPartnershipModal}
        onClose={() => setShowPartnershipModal(false)}
        ip={selectedIP}
      />

      <AddNewIPModal 
        isOpen={showAddIPModal}
        onClose={() => setShowAddIPModal(false)}
      />
    </div>
  );
};

export default IPCatalog;
