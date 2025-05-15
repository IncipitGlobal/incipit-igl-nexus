
import React, { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Factory, PenTool, Package, Truck, Gavel, Code, Megaphone, Store, Film, Bookmark, Share2 } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { toast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

interface ServiceProvider {
  id: string;
  name: string;
  image: string;
  description: string;
  tags: string[];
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

const featuredProviders: ServiceProvider[] = [
  {
    id: "1",
    name: "Global Packaging Solutions",
    image: "https://via.placeholder.com/150",
    description: "Premium eco-friendly packaging for all your product needs",
    tags: ["Product Packaging", "Sustainable", "Global Shipping"]
  },
  {
    id: "2",
    name: "Design Masters Studio",
    image: "https://via.placeholder.com/150",
    description: "Award-winning product design teams for your next big launch",
    tags: ["Product Design", "UI/UX", "Brand Identity"]
  },
  {
    id: "3",
    name: "IP Legal Experts",
    image: "https://via.placeholder.com/150",
    description: "Global IP protection and licensing specialists",
    tags: ["Legal Services", "IP Protection", "Global Licensing"]
  },
  {
    id: "4",
    name: "Fulfillment Pro",
    image: "https://via.placeholder.com/150",
    description: "End-to-end logistics solutions for e-commerce businesses",
    tags: ["Fulfillment", "Logistics", "Warehousing"]
  },
  {
    id: "5",
    name: "TechBuild Development",
    image: "https://via.placeholder.com/150",
    description: "Custom web and mobile app development for IP platforms",
    tags: ["Web Development", "Mobile Apps", "E-commerce"]
  },
  {
    id: "6",
    name: "Creator Network Global",
    image: "https://via.placeholder.com/150",
    description: "Connect with top-tier influencers across all platforms",
    tags: ["Influencers", "Content Creation", "Social Media"]
  }
];

const Services = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Filter providers based on search and category
  const filteredProviders = featuredProviders.filter(provider => {
    const matchesSearch = searchQuery === "" || 
      provider.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      provider.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategory === null || 
      provider.tags.some(tag => tag.toLowerCase().includes(activeCategory.toLowerCase()));
    
    return matchesSearch && matchesCategory;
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
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-igl-purple via-igl-purple-dark to-igl-gray-dark text-white py-16 px-4">
          <div className="container mx-auto max-w-5xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Launch and Scale Your Licensed or Co-Branded IP Products Globally
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl">
              Incipit Global provides everything you need to build a brand, launch licensed and co-branded products, 
              and monetize your intellectual property worldwide. From product development to influencer campaigns, 
              to global sales, we've got you covered.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <Input
                type="text"
                placeholder="Search services: designers, fulfillment, legal, packaging..."
                className="pl-10 py-6 rounded-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-white/70 focus:ring-igl-purple focus:border-igl-purple"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
            </div>
          </div>
        </section>
        
        {/* Categories Section */}
        <section className="py-12 px-4 bg-white">
          <div className="container mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Find Service Providers By Category</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {serviceCategories.map((category) => (
                <button
                  key={category.slug}
                  className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all border border-gray-100 shadow-sm hover:shadow-md ${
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
        
        {/* Featured Service Providers Ticker */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="container mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">Featured Service Providers</h2>
            <p className="text-gray-600 text-center mb-8">Top-rated partners to help bring your IP to market</p>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="py-4">
                {filteredProviders.map((provider) => (
                  <CarouselItem key={provider.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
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
                            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white"
                          >
                            <Bookmark size={16} />
                          </button>
                          <button 
                            onClick={() => handleShare(provider)}
                            className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white"
                          >
                            <Share2 size={16} />
                          </button>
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
                          >
                            View Profile
                          </Button>
                          <Button 
                            variant="default"
                            size="sm"
                            className="flex-1 bg-igl-purple hover:bg-igl-purple-dark"
                            onClick={() => handleContactClick(provider)}
                          >
                            Contact
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </section>
      </main>
      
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
