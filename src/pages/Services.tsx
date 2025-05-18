
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Factory, PenTool, Package, Truck, Gavel, Code, Megaphone, Store, Film, Bookmark, Share2 } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { toast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ServiceProvider {
  id: string;
  name: string;
  image: string;
  description: string;
  tags: string[];
  location: string;
  rating: number;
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
    image: "https://via.placeholder.com/300x200/9b87f5/ffffff?text=Global+Packaging",
    description: "Premium eco-friendly packaging for all your product needs",
    tags: ["Product Packaging", "Sustainable", "Global Shipping"],
    location: "Europe",
    rating: 4.8
  },
  {
    id: "2",
    name: "Design Masters Studio",
    image: "https://via.placeholder.com/300x200/7E69AB/ffffff?text=Design+Masters",
    description: "Award-winning product design teams for your next big launch",
    tags: ["Product Design", "UI/UX", "Brand Identity"],
    location: "North America",
    rating: 4.7
  },
  {
    id: "3",
    name: "IP Legal Experts",
    image: "https://via.placeholder.com/300x200/6E59A5/ffffff?text=IP+Legal",
    description: "Global IP protection and licensing specialists",
    tags: ["Legal Services", "IP Protection", "Global Licensing"],
    location: "Europe",
    rating: 4.9
  },
  {
    id: "4",
    name: "Fulfillment Pro",
    image: "https://via.placeholder.com/300x200/D6BCFA/333333?text=Fulfillment+Pro",
    description: "End-to-end logistics solutions for e-commerce businesses",
    tags: ["Fulfillment", "Logistics", "Warehousing"],
    location: "Asia",
    rating: 4.5
  },
  {
    id: "5",
    name: "TechBuild Development",
    image: "https://via.placeholder.com/300x200/E5DEFF/333333?text=TechBuild",
    description: "Custom web and mobile app development for IP platforms",
    tags: ["Web Development", "Mobile Apps", "E-commerce"],
    location: "North America",
    rating: 4.6
  },
  {
    id: "6",
    name: "Creator Network Global",
    image: "https://via.placeholder.com/300x200/FDE1D3/333333?text=Creator+Network",
    description: "Connect with top-tier influencers across all platforms",
    tags: ["Influencers", "Content Creation", "Social Media"],
    location: "Asia",
    rating: 4.7
  },
  {
    id: "7",
    name: "Legal Innovation Partners",
    image: "https://via.placeholder.com/300x200/D3E4FD/333333?text=Legal+Innovation",
    description: "Specialized legal services for digital IP and licensing",
    tags: ["Legal Services", "IP Innovation", "Contracts"],
    location: "Europe",
    rating: 4.8
  },
  {
    id: "8",
    name: "Global Manufacturing Hub",
    image: "https://via.placeholder.com/300x200/FEC6A1/333333?text=Manufacturing+Hub",
    description: "Premium manufacturing facilities with global distribution",
    tags: ["Manufacturing", "Production", "Distribution"],
    location: "Asia",
    rating: 4.4
  }
];

const Services = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);
  const [sortBy, setSortBy] = useState("featured");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: ""
  });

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

  const handleContactClick = (provider: ServiceProvider) => {
    setSelectedProvider(provider);
    setContactDialogOpen(true);
  };

  const handleBookmark = (provider: ServiceProvider) => {
    toast({
      title: "Service bookmarked",
      description: `You've bookmarked ${provider.name}`,
    });
  };

  const handleShare = (provider: ServiceProvider) => {
    toast({
      title: "Share this service",
      description: `Sharing options for ${provider.name}`,
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: `Your message to ${selectedProvider?.name} has been sent successfully.`,
    });
    setContactDialogOpen(false);
    setContactForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section with Banner */}
        <section className="relative">
          {/* Background Banner */}
          <div className="absolute inset-0 bg-gradient-to-br from-igl-purple via-igl-purple-dark to-igl-gray-dark overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://via.placeholder.com/1920x1080/1A1F2C/1A1F2C?text=')] bg-cover"></div>
            </div>
          </div>
          
          {/* Content */}
          <div className="relative z-10 text-white py-20 px-4">
            <div className="container mx-auto max-w-5xl">
              <div className="animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                  Launch and Scale Your Licensed or Co-Branded IP Products Globally
                </h1>
                <p className="text-lg md:text-xl mb-8 max-w-3xl opacity-90">
                  Incipit Global provides everything you need to build a brand, launch licensed and co-branded products, 
                  and monetize your intellectual property worldwide. From product development to influencer campaigns, 
                  to global sales, we've got you covered.
                </p>
                
                {/* Enhanced Search Bar with Filters */}
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 max-w-4xl">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-grow">
                      <Input
                        type="text"
                        placeholder="Search services: designers, fulfillment, legal, packaging..."
                        className="pl-10 py-6 rounded-lg bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder:text-white/70 focus:ring-igl-purple focus:border-igl-purple"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
                    </div>
                    
                    <div className="flex gap-2">
                      <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                        <SelectTrigger className="w-[180px] bg-white/20 text-white border-white/30">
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
                        <SelectTrigger className="w-[180px] bg-white/20 text-white border-white/30">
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
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Categories Section */}
        <section className="py-12 px-4 bg-white">
          <div className="container mx-auto">
            <div className="max-w-xl mx-auto text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Find Service Providers By Category</h2>
              <p className="text-gray-600">Connect with trusted experts in every part of the product development lifecycle</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {serviceCategories.map((category) => (
                <button
                  key={category.slug}
                  className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all hover:-translate-y-1 border border-gray-100 shadow-sm hover:shadow-md ${
                    activeCategory === category.slug 
                      ? "bg-igl-purple/10 border-igl-purple" 
                      : "bg-white hover:bg-gray-50"
                  }`}
                  onClick={() => handleCategoryClick(category.slug)}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                    activeCategory === category.slug 
                      ? "bg-igl-purple text-white" 
                      : "bg-gray-100"
                  }`}>
                    <category.icon size={20} />
                  </div>
                  <span className="text-sm font-medium text-center">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Service Providers */}
        <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto">
            <div className="max-w-xl mx-auto text-center mb-10 animate-fade-in">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Featured Service Providers</h2>
              <p className="text-gray-600">Top-rated partners to help bring your IP to market</p>
            </div>
            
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
                    {sortedProviders.map((provider) => (
                      <CarouselItem key={provider.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                        <div className="bg-white rounded-xl shadow-md overflow-hidden h-full transition-all hover:shadow-lg hover:-translate-y-1 border border-gray-100">
                          <div className="relative">
                            <AspectRatio ratio={16/9}>
                              <img 
                                src={provider.image} 
                                alt={provider.name}
                                className="object-cover w-full h-full"
                              />
                            </AspectRatio>
                            <div className="absolute top-2 right-2 flex space-x-1">
                              <button 
                                onClick={() => handleBookmark(provider)}
                                className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
                                aria-label="Bookmark"
                              >
                                <Bookmark size={16} />
                              </button>
                              <button 
                                onClick={() => handleShare(provider)}
                                className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all"
                                aria-label="Share"
                              >
                                <Share2 size={16} />
                              </button>
                            </div>
                            <div className="absolute bottom-2 left-2 bg-white/80 backdrop-blur-sm py-1 px-2 rounded-md flex items-center gap-1">
                              <span className="text-yellow-500">★</span>
                              <span className="text-sm font-medium">{provider.rating.toFixed(1)}</span>
                            </div>
                            <div className="absolute top-2 left-2 bg-igl-purple/80 backdrop-blur-sm py-1 px-2 rounded-md">
                              <span className="text-xs text-white font-medium">{provider.location}</span>
                            </div>
                          </div>
                          
                          <div className="p-5">
                            <h3 className="font-bold text-lg mb-2">{provider.name}</h3>
                            <p className="text-gray-600 text-sm mb-3">{provider.description}</p>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {provider.tags.map((tag, index) => (
                                <span 
                                  key={index} 
                                  className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full"
                                >
                                  {tag}
                                </span>
                              ))}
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
                                className="flex-1 bg-igl-purple hover:bg-igl-purple-dark"
                                asChild
                              >
                                <Link to={`/services/provider/${provider.id}`}>
                                  Contact
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex justify-center mt-8 gap-2">
                    <CarouselPrevious className="static transform-none" />
                    <CarouselNext className="static transform-none" />
                  </div>
                </Carousel>
              </div>
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-lg border border-gray-200">
                <div className="mb-4 text-gray-400">
                  <Search size={48} className="mx-auto" />
                </div>
                <h3 className="text-xl font-medium mb-2">No service providers found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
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
          </div>
        </section>
        
        {/* Success Stories Banner */}
        <section className="py-16 px-4 bg-gradient-to-br from-igl-purple/10 to-white relative overflow-hidden">
          <div className="container mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Success Stories</h2>
              <p className="text-gray-600 mb-8">
                See how other businesses have leveraged our service providers to successfully launch and scale their IP products
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="mb-4">
                    <div className="flex justify-center">
                      <img 
                        src="https://via.placeholder.com/80/9b87f5/ffffff?text=Logo" 
                        alt="Client logo" 
                        className="rounded-full" 
                      />
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">"We connected with a packaging expert through Incipit Global and increased our sales by 35% with the new eco-friendly design."</p>
                  <p className="font-bold">Sarah Johnson</p>
                  <p className="text-gray-500 text-sm">CEO, GreenTech</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="mb-4">
                    <div className="flex justify-center">
                      <img 
                        src="https://via.placeholder.com/80/7E69AB/ffffff?text=Logo" 
                        alt="Client logo" 
                        className="rounded-full" 
                      />
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">"The legal services we found here saved us from potential IP disasters and helped us secure licensing deals in 7 countries."</p>
                  <p className="font-bold">Michael Chen</p>
                  <p className="text-gray-500 text-sm">Founder, NextGen Games</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all">
                  <div className="mb-4">
                    <div className="flex justify-center">
                      <img 
                        src="https://via.placeholder.com/80/6E59A5/ffffff?text=Logo" 
                        alt="Client logo" 
                        className="rounded-full" 
                      />
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4 italic">"Working with fulfillment experts from Incipit Global's network helped us scale our operations to handle 10x order volume."</p>
                  <p className="font-bold">Elena Rodriguez</p>
                  <p className="text-gray-500 text-sm">Operations Director, FashionTech</p>
                </div>
              </div>
              
              <div className="mt-8">
                <Button variant="default" className="bg-igl-purple hover:bg-igl-purple-dark">
                  Read More Success Stories
                </Button>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-50">
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-igl-purple/20 animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-igl-purple/10 animate-pulse" style={{animationDelay: "1s"}}></div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12 px-4 bg-white border-t border-gray-100">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to bring your IP to market?</h2>
              <p className="text-gray-600 mb-8">
                Connect with our network of verified service providers today and start monetizing your intellectual property.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button variant="outline" size="lg">
                  Learn More About Incipit Global
                </Button>
                <Button variant="default" size="lg" className="bg-igl-purple hover:bg-igl-purple-dark">
                  Register Your IP Now
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Contact Dialog - We can remove this since we now have the profile page */}
      <Dialog open={contactDialogOpen} onOpenChange={setContactDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Contact {selectedProvider?.name}</DialogTitle>
            <DialogDescription>
              Send a message directly to this service provider. They'll reply to your email address.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleContactSubmit} className="space-y-4 pt-4">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Your Name
              </label>
              <Input 
                id="name"
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                required
              />
            </div>
            
            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <Input 
                id="email"
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                required
              />
            </div>
            
            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea 
                id="message"
                className="flex h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                required
              />
            </div>
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setContactDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Send Message</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  );
};

export default Services;
