
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Bookmark, 
  CheckCircle, 
  ChevronLeft, 
  MapPin, 
  MessageCircle, 
  Star, 
  Calendar, 
  Clock, 
  FileCheck, 
  Award, 
  BarChart3, 
  Mail,
  Share2,
  ThumbsUp,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  Heart 
} from "lucide-react";
import { useUser } from "@/contexts/UserContext";

// Type definition for service provider
interface ServiceProvider {
  id: string;
  name: string;
  logo: string;
  location: string;
  tags: string[];
  description: string;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  productionTime: string;
  certifications: string[];
  portfolio: PortfolioItem[];
  latestActivity: ActivityItem[];
  reviews: Review[];
}

interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

interface ActivityItem {
  id: string;
  type: "product" | "project";
  title: string;
  description: string;
  image: string;
  date: string;
  brands: string[];
}

interface Review {
  id: string;
  user: string;
  role: string;
  avatar: string;
  rating: number;
  date: string;
  content: string;
  helpful: number;
  userHasMarkedHelpful?: boolean;
}

// Mock data for the service provider (in a real app, this would come from an API)
const mockServiceProviders: Record<string, ServiceProvider> = {
  "1": {
    id: "1",
    name: "Global Packaging Solutions",
    logo: "https://via.placeholder.com/80/9b87f5/ffffff?text=GPI",
    location: "London, United Kingdom",
    tags: ["Product Packaging", "Sustainable", "Global Shipping"],
    description: "Premium eco-friendly packaging solutions for brands worldwide. We specialize in custom packaging designs that are both environmentally friendly and visually striking. Our team has over 15 years of experience working with top global brands.",
    isVerified: true,
    rating: 4.8,
    reviewCount: 47,
    productionTime: "2-4 weeks",
    certifications: ["ISO 9001", "FSC Certified", "EcoVadis Gold"],
    portfolio: [
      {
        id: "p1",
        image: "https://via.placeholder.com/600x400/9b87f5/ffffff?text=Eco+Packaging",
        title: "Eco-Friendly Gift Box",
        description: "Custom recyclable packaging for luxury cosmetics",
        tags: ["Recyclable", "Premium", "Cosmetics"],
        link: "#"
      },
      {
        id: "p2",
        image: "https://via.placeholder.com/600x400/7E69AB/ffffff?text=Food+Packaging",
        title: "Organic Food Containers",
        description: "Biodegradable packaging for organic food products",
        tags: ["Biodegradable", "Food Safe", "Retail"],
        link: "#"
      },
      {
        id: "p3",
        image: "https://via.placeholder.com/600x400/6E59A5/ffffff?text=Tech+Packaging",
        title: "Tech Product Packaging",
        description: "Minimalist design for consumer electronics",
        tags: ["Electronics", "Minimalist", "Protective"],
        link: "#"
      },
      {
        id: "p4",
        image: "https://via.placeholder.com/600x400/D6BCFA/333333?text=Luxury+Box",
        title: "Luxury Jewelry Box",
        description: "Hand-crafted packaging for premium jewelry items",
        tags: ["Luxury", "Handcrafted", "Jewelry"],
        link: "#"
      }
    ],
    latestActivity: [
      {
        id: "a1",
        type: "product",
        title: "Sustainable Clothing Packaging",
        description: "Developed fully compostable packaging for Fashion Brand X",
        image: "https://via.placeholder.com/300x200/E5DEFF/333333?text=Sustainable",
        date: "2 weeks ago",
        brands: ["Fashion Brand X", "Eco Materials Co"]
      },
      {
        id: "a2",
        type: "project",
        title: "Beverage Industry Collaboration",
        description: "Co-developed innovative can packaging with reduced material usage",
        image: "https://via.placeholder.com/300x200/FDE1D3/333333?text=Beverage",
        date: "1 month ago",
        brands: ["Beverage Inc", "Aluminum Suppliers Ltd"]
      }
    ],
    reviews: [
      {
        id: "r1",
        user: "Sarah Johnson",
        role: "Brand Manager",
        avatar: "https://via.placeholder.com/50/9b87f5/ffffff?text=SJ",
        rating: 5,
        date: "2 months ago",
        content: "Global Packaging Solutions provided exceptional service for our rebrand. Their sustainable materials and innovative designs helped us reduce our carbon footprint while enhancing our product presentation. The team was responsive and delivered ahead of schedule.",
        helpful: 12,
        userHasMarkedHelpful: true
      },
      {
        id: "r2",
        user: "Michael Chen",
        role: "Product Designer",
        avatar: "https://via.placeholder.com/50/7E69AB/ffffff?text=MC",
        rating: 4,
        date: "3 months ago",
        content: "We worked with Global Packaging on our limited edition release. The quality was outstanding and their attention to detail impressive. The only reason for 4 stars instead of 5 is that we had some delays in the initial design phase, but the final product more than made up for it.",
        helpful: 8
      },
      {
        id: "r3",
        user: "Amanda Rodriguez",
        role: "Sustainability Director",
        avatar: "https://via.placeholder.com/50/6E59A5/ffffff?text=AR",
        rating: 5,
        date: "1 month ago",
        content: "Their commitment to sustainability is genuine. We've worked with many packaging providers, and Global Packaging has the most comprehensive approach to eco-friendly materials. They helped us achieve our sustainability goals without compromising on aesthetics or protection.",
        helpful: 15
      }
    ]
  },
  "2": {
    id: "2",
    name: "Design Masters Studio",
    logo: "https://via.placeholder.com/80/7E69AB/ffffff?text=DMS",
    location: "New York, United States",
    tags: ["Product Design", "UI/UX", "Brand Identity"],
    description: "Award-winning product design teams for your next big launch. We combine stunning aesthetics with functional design to create products that stand out in the market and deliver exceptional user experiences.",
    isVerified: true,
    rating: 4.7,
    reviewCount: 39,
    productionTime: "3-6 weeks",
    certifications: ["AIGA Member", "Design Excellence Award 2023", "Red Dot Winner"],
    portfolio: [
      {
        id: "p1",
        image: "https://via.placeholder.com/600x400/7E69AB/ffffff?text=Product+Design",
        title: "Smart Home Controller",
        description: "Award-winning IoT device with intuitive interface",
        tags: ["IoT", "Hardware", "UI Design"],
        link: "#"
      },
      {
        id: "p2",
        image: "https://via.placeholder.com/600x400/9b87f5/ffffff?text=App+Design",
        title: "Health & Fitness App",
        description: "Complete UI/UX redesign for leading fitness platform",
        tags: ["Mobile App", "UI/UX", "Health Tech"],
        link: "#"
      },
      {
        id: "p3",
        image: "https://via.placeholder.com/600x400/D6BCFA/333333?text=Brand+Identity",
        title: "Tech Startup Rebrand",
        description: "Full brand identity system for fintech company",
        tags: ["Branding", "Identity", "Fintech"],
        link: "#"
      }
    ],
    latestActivity: [
      {
        id: "a1",
        type: "product",
        title: "Wearable Health Device",
        description: "Designed next-gen health monitoring wearable",
        image: "https://via.placeholder.com/300x200/E5DEFF/333333?text=Wearable",
        date: "3 weeks ago",
        brands: ["HealthTech Inc", "Silicon Partners"]
      },
      {
        id: "a2",
        type: "project",
        title: "Sustainable Packaging Design",
        description: "Created innovative packaging that reduces waste by 40%",
        image: "https://via.placeholder.com/300x200/FDE1D3/333333?text=Packaging",
        date: "2 months ago",
        brands: ["Green Products Co", "EcoPackage Inc"]
      }
    ],
    reviews: [
      {
        id: "r1",
        user: "James Wilson",
        role: "Product Manager",
        avatar: "https://via.placeholder.com/50/9b87f5/ffffff?text=JW",
        rating: 5,
        date: "1 month ago",
        content: "Design Masters Studio transformed our product concept into a market-ready reality. Their team not only created a beautiful design but also improved functionality in ways we hadn't even considered. The user testing data has been phenomenal since launch.",
        helpful: 10
      },
      {
        id: "r2",
        user: "Elena Kim",
        role: "Creative Director",
        avatar: "https://via.placeholder.com/50/7E69AB/ffffff?text=EK",
        rating: 4,
        date: "2 months ago",
        content: "Working with Design Masters was a collaborative and inspiring process. They bring a unique perspective to each project and are genuinely invested in the success of the products they design. Would definitely work with them again.",
        helpful: 7
      }
    ]
  }
};

// AI recommendation prompts
const aiRecommendations = [
  "Based on your profile, you might be interested in this provider's expertise in sustainable packaging.",
  "This provider's experience with luxury brands aligns with your recent projects.",
  "Their certified manufacturing processes could help improve your product quality standards.",
  "Their design approach matches your brand aesthetic based on your portfolio.",
  "Their international shipping capabilities could help expand your market reach."
];

const ServiceProviderProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, updateIglBalance } = useUser();
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [selectedReviewFilter, setSelectedReviewFilter] = useState("latest");
  const [contactForm, setContactForm] = useState({
    inquiryType: "",
    message: "",
  });
  const [activeTab, setActiveTab] = useState("portfolio");
  const [showAiSuggestion, setShowAiSuggestion] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [similarProviders, setSimilarProviders] = useState<{ id: string; name: string; image: string; tags: string[] }[]>([]);

  // Get the provider data based on the ID
  const provider = mockServiceProviders[id || "1"] || mockServiceProviders["1"];

  useEffect(() => {
    // Simulate loading reviews
    setReviews([...provider.reviews]);
    
    // Show AI recommendation after a short delay
    const timer = setTimeout(() => {
      setAiRecommendation(aiRecommendations[Math.floor(Math.random() * aiRecommendations.length)]);
      setShowAiSuggestion(true);
    }, 2000);
    
    // Generate similar providers
    setSimilarProviders([
      {
        id: "sim1",
        name: "EcoPack Design",
        image: "https://via.placeholder.com/300x200/D6BCFA/333333?text=EcoPack",
        tags: ["Packaging", "Eco-Friendly"]
      },
      {
        id: "sim2",
        name: "Global Design Solutions",
        image: "https://via.placeholder.com/300x200/9b87f5/ffffff?text=GDS",
        tags: ["Design", "Branding"]
      }
    ]);
    
    return () => clearTimeout(timer);
  }, [provider.id]);

  // Handle going back to services page
  const handleBackClick = () => {
    navigate(-1);
  };

  // Handle bookmark toggle
  const handleBookmarkClick = () => {
    setIsBookmarked(!isBookmarked);
    
    toast({
      title: isBookmarked ? "Removed from bookmarks" : "Added to bookmarks",
      description: isBookmarked 
        ? `${provider.name} has been removed from your bookmarks` 
        : `${provider.name} has been added to your bookmarks`,
    });
    
    // If adding to bookmarks, reward with IGL tokens
    if (!isBookmarked && user) {
      const newBalance = user.iglBalance + 5;
      updateIglBalance(newBalance);
      
      setTimeout(() => {
        toast({
          title: "Earned 5 IGL!",
          description: `You received 5 IGL for bookmarking a provider`,
        });
      }, 500);
    }
  };

  // Handle chat button click
  const handleChatClick = () => {
    toast({
      title: "Chat feature",
      description: "Opening chat with this provider. This feature is coming soon.",
    });
  };
  
  // Handle share button click
  const handleShareClick = () => {
    // In a real app, this would open a share dialog
    toast({
      title: "Share this provider",
      description: "Sharing options would appear here.",
    });
    
    // Give user IGL tokens for engagement
    if (user) {
      const newBalance = user.iglBalance + 3;
      updateIglBalance(newBalance);
      
      setTimeout(() => {
        toast({
          title: "Earned 3 IGL!",
          description: `You received 3 IGL for sharing a provider`,
        });
      }, 500);
    }
  };

  // Generate AI email draft based on inquiry type
  const generateAiEmailDraft = (inquiryType: string) => {
    const drafts: Record<string, string> = {
      "quote": `Dear ${provider.name},\n\nI'm interested in getting a quote for your services. My project involves [describe your project briefly].\n\nKey requirements:\n- [Requirement 1]\n- [Requirement 2]\n- [Requirement 3]\n\nMy timeline is [specify timeline], and I'm looking to start by [start date].\n\nKind regards,\n${user?.name || "Your name"}`,
      
      "project": `Dear ${provider.name},\n\nI'd like to explore a potential collaboration on a co-branded project. Here's a brief overview of what I have in mind:\n\n- Project description: [describe project]\n- Target audience: [target audience]\n- Timeline: [timeline]\n- Scope: [scope]\n\nWould you be interested in discussing this further?\n\nBest regards,\n${user?.name || "Your name"}`,
      
      "custom": `Dear ${provider.name},\n\nI'm reaching out to inquire about custom design services for [describe your needs].\n\nSome details about what I'm looking for:\n- [Detail 1]\n- [Detail 2]\n- [Detail 3]\n\nDo you offer this type of service, and what would be your process?\n\nThank you,\n${user?.name || "Your name"}`,
      
      "legal": `Dear ${provider.name},\n\nI'm seeking legal advice regarding intellectual property matters. Specifically, I need assistance with [describe your IP needs].\n\nMy situation involves [brief description of your circumstances].\n\nCould you let me know your availability for an initial consultation?\n\nRegards,\n${user?.name || "Your name"}`
    };
    
    return drafts[inquiryType] || "Please describe how I can help you with your inquiry.";
  };

  // Handle inquiry type selection
  const handleInquiryTypeChange = (value: string) => {
    setContactForm({
      inquiryType: value,
      message: generateAiEmailDraft(value)
    });
  };

  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would send the message to the provider
    toast({
      title: "Message sent",
      description: `Your message has been sent to ${provider.name}. They will respond shortly.`,
    });
    
    setIsContactDialogOpen(false);
    
    // Reward user with IGL tokens for engagement
    if (user) {
      const newBalance = user.iglBalance + 10;
      updateIglBalance(newBalance);
      
      setTimeout(() => {
        toast({
          title: "Earned 10 IGL!",
          description: `You received 10 IGL for contacting a service provider`,
        });
      }, 500);
    }
  };

  // Handle review helpful click
  const handleReviewHelpfulClick = (reviewId: string) => {
    setReviews(reviews.map(review => {
      if (review.id === reviewId) {
        const userHasMarkedHelpful = !review.userHasMarkedHelpful;
        return {
          ...review,
          helpful: userHasMarkedHelpful ? review.helpful + 1 : review.helpful - 1,
          userHasMarkedHelpful
        };
      }
      return review;
    }));
    
    toast({
      title: "Thank you for your feedback",
      description: "Your opinion helps others find quality service providers."
    });
  };

  // Get filtered reviews based on selected filter
  const getFilteredReviews = () => {
    const reviewsCopy = [...reviews];
    
    switch (selectedReviewFilter) {
      case "highest":
        return reviewsCopy.sort((a, b) => b.rating - a.rating);
      case "lowest":
        return reviewsCopy.sort((a, b) => a.rating - b.rating);
      case "helpful":
        return reviewsCopy.sort((a, b) => b.helpful - a.helpful);
      default: // latest
        return reviewsCopy.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
  };

  // Generate AI summary of reviews
  const generateAiReviewSummary = () => {
    // In a real app, this would be generated by AI based on actual reviews
    const summaries = [
      "Clients consistently praise their exceptional quality standards and attention to detail.",
      "Reviewers highlight their innovative approach and reliability in meeting deadlines.",
      "Customers value their industry expertise and responsive communication.",
      "Partners appreciate their collaborative approach and creative problem-solving abilities."
    ];
    
    return summaries[Math.floor(Math.random() * summaries.length)];
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        {/* AI Recommendation Tooltip */}
        {showAiSuggestion && (
          <div className="fixed bottom-6 right-6 max-w-xs z-50 transform transition-all duration-300 ease-in-out animate-fade-in">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-igl-purple/30">
              <div className="flex items-start gap-3">
                <div className="bg-igl-purple/10 p-2 rounded-full">
                  <span className="text-xl">✨</span>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-igl-purple mb-1">AI Insight</h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{aiRecommendation}</p>
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="p-0 h-auto text-igl-purple mt-1"
                    onClick={() => setShowAiSuggestion(false)}
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Back Button */}
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            onClick={handleBackClick} 
            className="mb-6 hover:bg-transparent"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Service Providers
          </Button>
        </div>
        
        {/* Header Section */}
        <section className="container mx-auto px-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-700">
            <div className="relative h-32 sm:h-40 md:h-48 bg-gradient-to-r from-igl-purple/30 to-igl-purple/10">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </div>
            
            <div className="p-6 md:p-8 -mt-16 relative">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Logo */}
                <Avatar className="h-24 w-24 rounded-xl border-4 border-white dark:border-gray-800 shadow-lg">
                  <img 
                    src={provider.logo} 
                    alt={`${provider.name} logo`} 
                    className="object-cover"
                  />
                </Avatar>
                
                {/* Provider Info */}
                <div className="flex-grow mt-10 md:mt-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold mr-2">{provider.name}</h1>
                    {provider.isVerified && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 flex items-center gap-1">
                              <CheckCircle size={14} />
                              <span>Verified</span>
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="text-sm">This provider has been verified by Incipit Global</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
                    <MapPin size={16} />
                    <span>{provider.location}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {provider.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="bg-igl-purple/10 text-igl-purple">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star size={18} fill="currentColor" />
                      <span className="font-bold text-lg">{provider.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-gray-600 dark:text-gray-400">
                      ({provider.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
                  <Button
                    variant="outline"
                    className={isBookmarked ? "border-igl-purple text-igl-purple" : ""}
                    onClick={handleBookmarkClick}
                  >
                    <Heart size={20} className={isBookmarked ? "fill-igl-purple" : ""} />
                    <span className="ml-2">{isBookmarked ? "Saved" : "Save"}</span>
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={handleShareClick}
                  >
                    <Share2 size={20} />
                    <span className="ml-2">Share</span>
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={handleChatClick}
                  >
                    <MessageCircle size={20} />
                    <span className="ml-2">Chat</span>
                  </Button>
                  <Button 
                    variant="default"
                    className="bg-igl-purple hover:bg-igl-purple/90 text-white"
                    onClick={() => setIsContactDialogOpen(true)}
                  >
                    <Mail size={20} />
                    <span className="ml-2">Contact</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Main Content */}
        <section className="container mx-auto px-4 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Business Overview */}
              <Card className="overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="bg-gradient-to-r from-igl-purple/20 to-igl-purple/5 p-4">
                  <h2 className="text-xl font-bold">Business Overview</h2>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-5">
                    {/* About */}
                    <div>
                      <h3 className="text-lg font-medium mb-2">About</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {provider.description}
                      </p>
                    </div>
                    
                    {/* Production Time */}
                    <div className="flex items-center gap-3">
                      <div className="bg-igl-purple/10 p-2 rounded-full">
                        <Clock size={20} className="text-igl-purple" />
                      </div>
                      <div>
                        <h3 className="font-medium">Average Production Time</h3>
                        <p className="text-gray-600 dark:text-gray-400">{provider.productionTime}</p>
                      </div>
                    </div>
                    
                    {/* Terms & Conditions */}
                    <div className="flex items-center gap-3">
                      <div className="bg-igl-purple/10 p-2 rounded-full">
                        <FileCheck size={20} className="text-igl-purple" />
                      </div>
                      <div>
                        <h3 className="font-medium">Business Terms</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          <Button variant="link" className="p-0 h-auto text-igl-purple">
                            View Terms & Conditions <ExternalLink size={14} className="ml-1" />
                          </Button>
                        </p>
                      </div>
                    </div>
                    
                    {/* Certifications */}
                    <div>
                      <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
                        <Award size={18} className="text-igl-purple" />
                        Certifications
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {provider.certifications.map((cert, index) => (
                          <Badge key={index} variant="outline" className="bg-gray-50">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Latest Activity */}
              <Card className="overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="bg-gradient-to-r from-igl-purple/20 to-igl-purple/5 p-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <BarChart3 size={20} className="text-igl-purple" />
                    Latest Activity
                  </h2>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {provider.latestActivity.map((activity) => (
                      <div key={activity.id} className="flex gap-4 group hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-all">
                        <div className="w-20 h-20 flex-shrink-0 rounded-md overflow-hidden">
                          <img 
                            src={activity.image} 
                            alt={activity.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className={activity.type === "product" ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700"}>
                              {activity.type === "product" ? "Product" : "Project"}
                            </Badge>
                            <span className="text-sm text-gray-500 flex items-center gap-1">
                              <Calendar size={14} />
                              {activity.date}
                            </span>
                          </div>
                          <h3 className="font-medium mb-1">{activity.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{activity.description}</p>
                          <div className="text-xs text-gray-500">
                            {activity.brands.length > 0 && (
                              <span>With: {activity.brands.join(", ")}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Similar Providers */}
              <Card className="overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="bg-gradient-to-r from-igl-purple/20 to-igl-purple/5 p-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <span className="text-igl-purple">✨</span>
                    AI Suggested Providers
                  </h2>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {similarProviders.map((similarProvider) => (
                      <div key={similarProvider.id} className="flex gap-3 items-center border-b border-gray-100 dark:border-gray-800 pb-4 last:pb-0 last:border-0">
                        <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden">
                          <img 
                            src={similarProvider.image} 
                            alt={similarProvider.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-medium mb-1">{similarProvider.name}</h3>
                          <div className="flex flex-wrap gap-1">
                            {similarProvider.tags.map((tag, i) => (
                              <span key={i} className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full text-gray-600 dark:text-gray-400">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="flex-shrink-0"
                          onClick={() => navigate(`/services/provider/${similarProvider.id}`)}
                        >
                          <ArrowRight size={16} />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Right Column - Portfolio & Reviews */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs for Portfolio and Reviews */}
              <Tabs 
                value={activeTab} 
                onValueChange={setActiveTab} 
                className="w-full"
              >
                <div className="bg-white dark:bg-gray-800 rounded-t-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <TabsList className="w-full justify-start p-0 h-auto bg-transparent border-b border-gray-200 dark:border-gray-700">
                    <TabsTrigger 
                      value="portfolio" 
                      className={`py-4 px-6 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-igl-purple data-[state=active]:text-igl-purple data-[state=active]:shadow-none ${
                        activeTab === "portfolio" ? "border-b-2 border-igl-purple text-igl-purple" : ""
                      }`}
                    >
                      Portfolio
                    </TabsTrigger>
                    <TabsTrigger 
                      value="reviews" 
                      className={`py-4 px-6 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-igl-purple data-[state=active]:text-igl-purple data-[state=active]:shadow-none ${
                        activeTab === "reviews" ? "border-b-2 border-igl-purple text-igl-purple" : ""
                      }`}
                    >
                      Reviews
                    </TabsTrigger>
                  </TabsList>
                </div>
                
                {/* Portfolio Tab */}
                <TabsContent value="portfolio" className="mt-0">
                  <div className="bg-white dark:bg-gray-800 rounded-b-xl border border-gray-200 dark:border-gray-700 border-t-0 p-6">
                    <div className="mb-6">
                      <h2 className="text-xl font-bold">Portfolio & Products</h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                        Browse through {provider.name}'s latest work and projects
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {provider.portfolio.map((item) => (
                        <Card key={item.id} className="overflow-hidden hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700">
                          <AspectRatio ratio={4/3}>
                            <img 
                              src={item.image} 
                              alt={item.title} 
                              className="object-cover w-full h-full"
                            />
                          </AspectRatio>
                          <CardContent className="p-4">
                            <h3 className="font-bold mb-2 text-lg">{item.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {item.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            {item.link && (
                              <Button variant="link" className="p-0 h-auto text-igl-purple">
                                View Project <ExternalLink size={14} className="ml-1" />
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </TabsContent>
                
                {/* Reviews Tab */}
                <TabsContent value="reviews" className="mt-0">
                  <div className="bg-white dark:bg-gray-800 rounded-b-xl border border-gray-200 dark:border-gray-700 border-t-0 p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                      <div>
                        <h2 className="text-xl font-bold">Customer Reviews</h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                          See what customers are saying about this provider
                        </p>
                      </div>
                      
                      <div className="mt-3 sm:mt-0">
                        <Select value={selectedReviewFilter} onValueChange={setSelectedReviewFilter}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter reviews" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="latest">Latest Reviews</SelectItem>
                            <SelectItem value="highest">Highest Rated</SelectItem>
                            <SelectItem value="lowest">Lowest Rated</SelectItem>
                            <SelectItem value="helpful">Most Helpful</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    {/* AI Summary */}
                    <div className="mb-8 bg-igl-purple/5 border border-igl-purple/20 rounded-lg p-4">
                      <h3 className="font-medium text-igl-purple mb-2 flex items-center gap-2">
                        <span className="text-lg">✨</span> AI Review Summary
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        {generateAiReviewSummary()}
                      </p>
                    </div>
                    
                    {/* Rating Breakdown */}
                    <div className="mb-8 p-5 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="flex items-end gap-4 mb-4">
                        <div className="text-4xl font-bold text-igl-purple">
                          {provider.rating.toFixed(1)}
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1 text-yellow-500">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star 
                                key={star} 
                                size={16} 
                                fill={star <= Math.round(provider.rating) ? "currentColor" : "none"}
                                stroke={star <= Math.round(provider.rating) ? "currentColor" : "currentColor"}
                              />
                            ))}
                          </div>
                          <div className="text-sm text-gray-500">
                            Based on {provider.reviewCount} reviews
                          </div>
                        </div>
                      </div>
                      
                      {/* Rating Bars */}
                      <div className="space-y-2">
                        {[5, 4, 3, 2, 1].map((rating) => {
                          const count = provider.reviews.filter(r => Math.round(r.rating) === rating).length;
                          const percentage = (count / provider.reviews.length) * 100;
                          
                          return (
                            <div key={rating} className="flex items-center gap-2">
                              <div className="w-12 text-sm text-gray-500">{rating} stars</div>
                              <div className="flex-grow">
                                <Progress value={percentage} className="h-2" />
                              </div>
                              <div className="w-10 text-xs text-gray-500">{Math.round(percentage)}%</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    
                    {/* Reviews List */}
                    <div className="space-y-6">
                      {getFilteredReviews().map((review) => (
                        <div key={review.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 bg-white dark:bg-gray-800 hover:shadow-md transition-all">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Avatar className="border border-gray-200">
                                <img src={review.avatar} alt={review.user} />
                              </Avatar>
                              <div>
                                <div className="font-medium">{review.user}</div>
                                <div className="text-sm text-gray-500">{review.role}</div>
                              </div>
                            </div>
                            <div className="text-sm text-gray-500">{review.date}</div>
                          </div>
                          
                          <div className="flex items-center gap-1 text-yellow-500 mb-3">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star 
                                key={star} 
                                size={16} 
                                fill={star <= Math.round(review.rating) ? "currentColor" : "none"}
                                stroke={star <= Math.round(review.rating) ? "currentColor" : "currentColor"}
                              />
                            ))}
                          </div>
                          
                          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                            {review.content}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm">
                              <Button 
                                variant={review.userHasMarkedHelpful ? "secondary" : "ghost"} 
                                size="sm" 
                                className="h-8 text-gray-500 hover:text-gray-700"
                                onClick={() => handleReviewHelpfulClick(review.id)}
                              >
                                <ThumbsUp size={14} className={review.userHasMarkedHelpful ? "text-igl-purple mr-1" : "mr-1"} />
                                Helpful ({review.helpful})
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 text-gray-500 hover:text-gray-700"
                                onClick={() => toast({ title: "Thank you", description: "Your report has been submitted for review." })}
                              >
                                <AlertCircle size={14} className="mr-1" />
                                Report
                              </Button>
                            </div>
                            
                            {user && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 text-igl-purple"
                                onClick={() => toast({ title: "AI Analysis", description: "This review appears genuine based on comparing with other verified reviews.", className: "bg-igl-purple/5 border-igl-purple/20" })}
                              >
                                <span className="mr-1">✨</span>
                                Analyze with AI
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
        
        {/* Contact Dialog */}
        <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Contact {provider.name}</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleContactSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label htmlFor="inquiryType" className="text-sm font-medium">
                  Type of Inquiry
                </label>
                <Select value={contactForm.inquiryType} onValueChange={handleInquiryTypeChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select inquiry type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quote">Request Quote</SelectItem>
                    <SelectItem value="project">Start Co-Project</SelectItem>
                    <SelectItem value="custom">Custom Design</SelectItem>
                    <SelectItem value="legal">Legal Advice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {user && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Name</label>
                    <Input value={user.name} disabled className="bg-gray-50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Email</label>
                    <Input value={user.email} disabled className="bg-gray-50" />
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  {contactForm.inquiryType && (
                    <span className="text-xs text-gray-500 flex items-center gap-1 bg-igl-purple/5 px-2 py-1 rounded-md">
                      <span className="text-xs">✨</span> AI-generated draft
                    </span>
                  )}
                </div>
                <Textarea 
                  id="message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  placeholder="Write your message here..."
                  className="min-h-[200px] resize-y"
                  required
                />
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsContactDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-igl-purple hover:bg-igl-purple/90">
                  Send Message
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </main>
      
      <Footer />
    </div>
  );
};

export default ServiceProviderProfile;
