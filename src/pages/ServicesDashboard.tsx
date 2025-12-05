import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Factory, PenTool, Package, Truck, Gavel, Code, Megaphone, Store, Film, Heart, Share2, Star, MapPin, CheckCircle } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUser } from "@/contexts/UserContext";
import { useWallet } from "@/hooks/useWallet";
import { motion } from "framer-motion";

interface ServiceProvider {
  id: string;
  name: string;
  image: string;
  description: string;
  tags: string[];
  location: string;
  rating: number;
  isVerified?: boolean;
}

const serviceCategories = [
  { name: "Factories & Laboratories", icon: Factory, slug: "factories" },
  { name: "Product Designers", icon: PenTool, slug: "designers" },
  { name: "Packaging Solutions", icon: Package, slug: "packaging" },
  { name: "Fulfillment & Logistics", icon: Truck, slug: "logistics" },
  { name: "Legal Services", icon: Gavel, slug: "legal" },
  { name: "Web Developers", icon: Code, slug: "developers" },
  { name: "Marketers", icon: Megaphone, slug: "marketers" },
  { name: "Retailers & Distributors", icon: Store, slug: "retailers" },
  { name: "Content Creators & Influencers", icon: Film, slug: "creators" },
];

const regions = [
  { name: "All Regions", value: "all" },
  { name: "North America", value: "north-america" },
  { name: "Europe", value: "europe" },
  { name: "Asia", value: "asia" },
  { name: "Australia", value: "australia" },
  { name: "Africa", value: "africa" },
  { name: "South America", value: "south-america" }
];

const featuredProviders: ServiceProvider[] = [
  {
    id: "1",
    name: "Global Packaging Solutions",
    image: "https://via.placeholder.com/600x400/9b87f5/ffffff?text=Global+Packaging",
    description: "Premium eco-friendly packaging for all your product needs",
    tags: ["Product Packaging", "Sustainable", "Global Shipping"],
    location: "Europe",
    rating: 4.8,
    isVerified: true
  },
  {
    id: "2",
    name: "Design Masters Studio",
    image: "https://via.placeholder.com/600x400/7E69AB/ffffff?text=Design+Masters",
    description: "Award-winning product design teams for your next big launch",
    tags: ["Product Design", "UI/UX", "Brand Identity"],
    location: "North America",
    rating: 4.7,
    isVerified: true
  },
  {
    id: "3",
    name: "IP Legal Experts",
    image: "https://via.placeholder.com/600x400/6E59A5/ffffff?text=IP+Legal",
    description: "Global IP protection and licensing specialists",
    tags: ["Legal Services", "IP Protection", "Global Licensing"],
    location: "Europe",
    rating: 4.9,
    isVerified: true
  },
  {
    id: "4",
    name: "Fulfillment Pro",
    image: "https://via.placeholder.com/600x400/D6BCFA/333333?text=Fulfillment+Pro",
    description: "End-to-end logistics solutions for e-commerce businesses",
    tags: ["Fulfillment", "Logistics", "Warehousing"],
    location: "Asia",
    rating: 4.5
  },
  {
    id: "5",
    name: "TechBuild Development",
    image: "https://via.placeholder.com/600x400/E5DEFF/333333?text=TechBuild",
    description: "Custom web and mobile app development for IP platforms",
    tags: ["Web Development", "Mobile Apps", "E-commerce"],
    location: "North America",
    rating: 4.6,
    isVerified: true
  },
  {
    id: "6",
    name: "Creator Network Global",
    image: "https://via.placeholder.com/600x400/FDE1D3/333333?text=Creator+Network",
    description: "Connect with top-tier influencers across all platforms",
    tags: ["Influencers", "Content Creation", "Social Media"],
    location: "Asia",
    rating: 4.7
  },
  {
    id: "7",
    name: "Legal Innovation Partners",
    image: "https://via.placeholder.com/600x400/D3E4FD/333333?text=Legal+Innovation",
    description: "Specialized legal services for digital IP and licensing",
    tags: ["Legal Services", "IP Innovation", "Contracts"],
    location: "Europe",
    rating: 4.8,
    isVerified: true
  },
  {
    id: "8",
    name: "Global Manufacturing Hub",
    image: "https://via.placeholder.com/600x400/FEC6A1/333333?text=Manufacturing+Hub",
    description: "Premium manufacturing facilities with global distribution",
    tags: ["Manufacturing", "Production", "Distribution"],
    location: "Asia",
    rating: 4.4
  }
];

const ServicesDashboard = () => {
  const { toast } = useToast();
  const { user } = useUser();
  const { creditWallet } = useWallet();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);
  const [sortBy, setSortBy] = useState("featured");
  const [contactForm, setContactForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    message: ""
  });
  const [bookmarkedProviders, setBookmarkedProviders] = useState<string[]>([]);

  // Filter providers based on search, category, and region
  const filteredProviders = featuredProviders.filter(provider => {
    const matchesSearch = searchQuery === "" || 
      provider.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      provider.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategory === null || 
      provider.tags.some(tag => tag.toLowerCase().includes(activeCategory.toLowerCase()));
    
    const matchesRegion = selectedRegion === "all" || provider.location.toLowerCase() === selectedRegion.toLowerCase();
    
    return matchesSearch && matchesCategory && matchesRegion;
  });

  // Sort providers based on selected sort option
  const sortedProviders = [...filteredProviders].sort((a, b) => {
    if (sortBy === "rating") {
      return b.rating - a.rating;
    } else if (sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "name-desc") {
      return b.name.localeCompare(a.name);
    }
    // Default: featured (keep original order)
    return 0;
  });

  const handleCategoryClick = (slug: string) => {
    setActiveCategory(activeCategory === slug ? null : slug);
  };

  const handleBookmark = async (provider: ServiceProvider) => {
    const isBookmarked = bookmarkedProviders.includes(provider.id);
    let newBookmarkedProviders: string[];
    
    if (isBookmarked) {
      newBookmarkedProviders = bookmarkedProviders.filter(id => id !== provider.id);
      toast({
        title: "Provider removed from bookmarks",
        description: `You've removed ${provider.name} from your bookmarks`,
      });
    } else {
      newBookmarkedProviders = [...bookmarkedProviders, provider.id];
      toast({
        title: "Provider bookmarked",
        description: `You've bookmarked ${provider.name}`,
      });
      
      // Award IGL tokens for bookmarking via secure backend
      if (user) {
        await creditWallet(5, 'reward', `Bookmark reward for ${provider.name}`);
        
        setTimeout(() => {
          toast({
            title: "Earned 5 IGL!",
            description: `You received 5 IGL for bookmarking a service provider`,
          });
        }, 500);
      }
    }
    
    setBookmarkedProviders(newBookmarkedProviders);
  };

  const handleShare = async (provider: ServiceProvider) => {
    // Award IGL tokens for sharing via secure backend
    if (user) {
      await creditWallet(5, 'reward', `Share reward for ${provider.name}`);
      
      toast({
        title: "Earned 5 IGL!",
        description: `You received 5 IGL for sharing ${provider.name}`,
      });
    } else {
      toast({
        title: "Share this provider",
        description: `Sharing options for ${provider.name}`,
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Service Providers</h1>
        <p className="text-muted-foreground">
          Connect with trusted experts in every part of the product development lifecycle
        </p>
      </div>
      
      {/* Search and Filters */}
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Input
                type="text"
                placeholder="Search services: designers, fulfillment, legal, packaging..."
                className="pl-10 py-6 rounded-lg border-gray-200 dark:border-gray-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
            
            <div className="flex gap-2">
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {regions.map((region) => (
                      <SelectItem key={region.value} value={region.value}>
                        {region.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="rating">Highest Rating</SelectItem>
                    <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                    <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Categories Section */}
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4">Service Categories</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {serviceCategories.map((category) => (
              <button
                key={category.slug}
                className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all hover:-translate-y-1 border shadow-sm hover:shadow-md ${
                  activeCategory === category.slug 
                    ? "bg-igl-purple/10 border-igl-purple text-igl-purple" 
                    : "bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-700"
                }`}
                onClick={() => handleCategoryClick(category.slug)}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  activeCategory === category.slug 
                    ? "bg-igl-purple text-white" 
                    : "bg-gray-100 dark:bg-gray-700"
                }`}>
                  <category.icon size={20} />
                </div>
                <span className="text-sm font-medium text-center">{category.name}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Featured Service Providers */}
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4">Featured Service Providers</h2>
          
          {sortedProviders.length > 0 ? (
            <div>
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {sortedProviders.map((provider) => {
                    const isBookmarked = bookmarkedProviders.includes(provider.id);
                    
                    return (
                      <CarouselItem key={provider.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                        <Card className="h-full overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                          <div className="relative">
                            <AspectRatio ratio={16/9}>
                              <img 
                                src={provider.image} 
                                alt={provider.name}
                                className="object-cover w-full h-full"
                              />
                            </AspectRatio>
                            
                            {/* Action buttons */}
                            <div className="absolute top-2 right-2 flex space-x-1">
                              <button 
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  handleBookmark(provider);
                                }}
                                className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
                                aria-label="Bookmark"
                              >
                                <Heart size={16} className={isBookmarked ? "fill-igl-purple text-igl-purple" : ""} />
                              </button>
                              <button 
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  handleShare(provider);
                                }}
                                className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
                                aria-label="Share"
                              >
                                <Share2 size={16} />
                              </button>
                            </div>
                            
                            {/* Rating badge */}
                            <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm py-1 px-2 rounded-md flex items-center gap-1">
                              <Star size={14} fill="currentColor" className="text-yellow-500" />
                              <span className="text-sm font-medium">{provider.rating.toFixed(1)}</span>
                            </div>
                            
                            {/* Location badge */}
                            <div className="absolute bottom-2 left-2 bg-igl-purple/80 backdrop-blur-sm py-1 px-2 rounded-md flex items-center gap-1">
                              <MapPin size={12} className="text-white" />
                              <span className="text-xs text-white font-medium">{provider.location}</span>
                            </div>
                            
                            {/* Verified badge */}
                            {provider.isVerified && (
                              <div className="absolute top-2 left-2 bg-green-500/80 backdrop-blur-sm py-1 px-2 rounded-md flex items-center gap-1">
                                <CheckCircle size={12} className="text-white" />
                                <span className="text-xs text-white font-medium">Verified</span>
                              </div>
                            )}
                          </div>
                          
                          <CardContent className="p-5">
                            <h3 className="font-bold text-lg mb-2">{provider.name}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">{provider.description}</p>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {provider.tags.slice(0, 2).map((tag, index) => (
                                <Badge 
                                  key={index} 
                                  variant="secondary"
                                  className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs"
                                >
                                  {tag}
                                </Badge>
                              ))}
                              {provider.tags.length > 2 && (
                                <Badge 
                                  variant="outline"
                                  className="text-xs text-gray-500"
                                >
                                  +{provider.tags.length - 2} more
                                </Badge>
                              )}
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="flex-1"
                                asChild
                              >
                                <Link to={`/services/provider/${provider.id}`}>
                                  View Profile
                                </Link>
                              </Button>
                              <Button 
                                variant="default"
                                size="sm"
                                className="flex-1 bg-igl-purple hover:bg-igl-purple/90"
                                asChild
                              >
                                <Link to={`/services/provider/${provider.id}`}>
                                  Contact
                                </Link>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    );
                  })}
                </CarouselContent>
                <div className="flex justify-center mt-8 gap-2">
                  <CarouselPrevious className="static transform-none" />
                  <CarouselNext className="static transform-none" />
                </div>
              </Carousel>
            </div>
          ) : (
            <div className="text-center py-10 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="mb-4 text-gray-400">
                <Search size={48} className="mx-auto" />
              </div>
              <h3 className="text-xl font-medium mb-2">No service providers found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your search or filter criteria</p>
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory(null);
                  setSelectedRegion("all");
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ServicesDashboard;
