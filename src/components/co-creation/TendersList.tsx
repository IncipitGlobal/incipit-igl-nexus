
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Tag, ArrowRight, ThumbsUp, Share2, BookmarkPlus, MessageSquare } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/use-toast";

// Mock data for co-creation opportunities
const MOCK_OPPORTUNITIES = [
  {
    id: "1",
    title: "Automotive Heritage Museum Collection",
    type: "co-branding",
    category: "automotive",
    country: "it",
    prize: "25k-100k",
    organization: "Turin Motor Heritage",
    deadline: "2025-06-30",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=400",
    featured: true,
    description: "Seeking partners to co-brand a limited edition collection inspired by classic automotive designs from the 1960s.",
    votes: 42,
    shares: 18,
    comments: 7
  },
  {
    id: "2",
    title: "Digital Art Competition",
    type: "competition",
    category: "art",
    country: "global",
    prize: "over100k",
    organization: "Incipit Global",
    deadline: "2025-07-15",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=400",
    featured: false,
    description: "Global competition for digital artists to create collections that will be featured across Incipit Global platforms.",
    votes: 128,
    shares: 64,
    comments: 25
  },
  {
    id: "3",
    title: "Wellness Product Development Tender",
    type: "tender",
    category: "wellness",
    country: "us",
    prize: "5k-25k",
    organization: "NaturEssence Labs",
    deadline: "2025-08-10",
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=400",
    featured: false,
    description: "Seeking innovative wellness product concepts for co-development with established wellness brands.",
    votes: 76,
    shares: 31,
    comments: 12
  },
  {
    id: "4",
    title: "Museum Exhibition Collaboration",
    type: "event",
    category: "art",
    country: "fr",
    prize: "25k-100k",
    organization: "Paris Cultural Institute",
    deadline: "2025-09-01",
    image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=400",
    featured: true,
    description: "Partner with leading museums for a traveling exhibition showcasing the intersection of technology and traditional art.",
    votes: 94,
    shares: 47,
    comments: 20
  },
  {
    id: "5",
    title: "Gaming Character Design Contest",
    type: "competition",
    category: "gaming",
    country: "jp",
    prize: "5k-25k",
    organization: "NextGen Games",
    deadline: "2025-07-20",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=400",
    featured: false,
    description: "Create original characters that could be featured in upcoming game titles with royalty agreements.",
    votes: 156,
    shares: 89,
    comments: 34
  },
  {
    id: "6",
    title: "Tech Startup Co-branding Initiative",
    type: "co-branding",
    category: "tech",
    country: "us",
    prize: "under5k",
    organization: "InnovateHub",
    deadline: "2025-08-15",
    image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?q=80&w=400",
    featured: false,
    description: "Opportunity for tech startups to co-brand products with established industry leaders.",
    votes: 64,
    shares: 27,
    comments: 9
  }
];

interface TendersListProps {
  typeFilter?: string;
  countryFilter?: string;
  categoryFilter?: string;
  prizeFilter?: string;
}

const TendersList: React.FC<TendersListProps> = ({
  typeFilter = "",
  countryFilter = "",
  categoryFilter = "",
  prizeFilter = ""
}) => {
  // Local state for user interactions
  const [votedItems, setVotedItems] = useState<string[]>([]);
  const [sharedItems, setSharedItems] = useState<string[]>([]);
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);
  const [opportunitiesData, setOpportunitiesData] = useState(MOCK_OPPORTUNITIES);
  
  // Filter opportunities based on selected filters
  const filteredOpportunities = opportunitiesData.filter(opp => {
    if (typeFilter && typeFilter !== "all" && opp.type !== typeFilter) return false;
    if (countryFilter && countryFilter !== "all" && opp.country !== countryFilter) return false;
    if (categoryFilter && categoryFilter !== "all" && opp.category !== categoryFilter) return false;
    if (prizeFilter && prizeFilter !== "all" && opp.prize !== prizeFilter) return false;
    return true;
  });

  const getTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      "co-branding": "Co-branding",
      "tender": "Tender",
      "event": "Event",
      "competition": "Competition"
    };
    return types[type] || type;
  };

  const getCategoryLabel = (category: string) => {
    const categories: Record<string, string> = {
      "art": "Art & Design",
      "automotive": "Automotive",
      "celebrity": "Celebrities & Sports",
      "fashion": "Fashion",
      "gaming": "Gaming",
      "wellness": "Wellness",
      "tech": "Tech",
      "music": "Music",
      "education": "Education"
    };
    return categories[category] || category;
  };

  const handleVote = (opportunityId: string) => {
    if (votedItems.includes(opportunityId)) {
      // User already voted, so remove vote
      setVotedItems(votedItems.filter(id => id !== opportunityId));
      setOpportunitiesData(prev => 
        prev.map(opp => 
          opp.id === opportunityId ? { ...opp, votes: opp.votes - 1 } : opp
        )
      );
    } else {
      // New vote
      setVotedItems([...votedItems, opportunityId]);
      setOpportunitiesData(prev => 
        prev.map(opp => 
          opp.id === opportunityId ? { ...opp, votes: opp.votes + 1 } : opp
        )
      );
      
      // Show reward notification
      toast({
        title: "Vote registered!",
        description: "You earned 10 IGL tokens for engaging with this opportunity.",
      });
    }
  };

  const handleBookmark = (opportunityId: string) => {
    if (!bookmarkedItems.includes(opportunityId)) {
      setBookmarkedItems([...bookmarkedItems, opportunityId]);
      
      // Show reward notification
      toast({
        title: "Opportunity bookmarked!",
        description: "You earned 25 IGL tokens for saving this opportunity.",
      });
    } else {
      setBookmarkedItems(bookmarkedItems.filter(id => id !== opportunityId));
    }
  };

  const handleShare = (opportunityId: string, platform: string) => {
    if (!sharedItems.includes(opportunityId)) {
      setSharedItems([...sharedItems, opportunityId]);
      setOpportunitiesData(prev => 
        prev.map(opp => 
          opp.id === opportunityId ? { ...opp, shares: opp.shares + 1 } : opp
        )
      );
    }
    
    // Show reward notification
    toast({
      title: `Shared on ${platform}!`,
      description: `You earned 50 IGL tokens for sharing this opportunity on ${platform}.`,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Available Opportunities</h2>
        <p className="text-gray-600">{filteredOpportunities.length} results</p>
      </div>
      
      {filteredOpportunities.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium text-gray-700">No opportunities match your search criteria</h3>
          <p className="text-gray-500 mt-2">Try adjusting your filters or check back later for new listings</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.map((opportunity) => (
            <Card key={opportunity.id} className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={opportunity.image} 
                  alt={opportunity.title} 
                  className="w-full h-full object-cover"
                />
                {opportunity.featured && (
                  <Badge className="absolute top-3 right-3 bg-igl-orange text-white">
                    Featured
                  </Badge>
                )}
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 mb-2">
                  <Tag size={16} className="text-igl-purple" />
                  <Badge variant="outline" className="bg-gray-50 text-gray-700">
                    {getTypeLabel(opportunity.type)}
                  </Badge>
                  <Badge variant="outline" className="bg-gray-50 text-gray-700">
                    {getCategoryLabel(opportunity.category)}
                  </Badge>
                </div>
                <CardTitle className="line-clamp-2">{opportunity.title}</CardTitle>
                <CardDescription className="text-sm">
                  By {opportunity.organization}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pb-2">
                <p className="text-gray-600 line-clamp-3">{opportunity.description}</p>
              </CardContent>
              
              <CardFooter className="flex flex-col gap-4 pt-2">
                <div className="flex justify-between items-center w-full text-sm text-gray-500">
                  <span>
                    Deadline: {new Date(opportunity.deadline).toLocaleDateString()}
                  </span>
                  <Link 
                    to={`/co-creation/${opportunity.id}`} 
                    className="text-igl-purple flex items-center hover:underline"
                  >
                    View details <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>

                <div className="flex justify-between items-center w-full border-t pt-3">
                  <div className="flex space-x-1">
                    {/* Vote button */}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`px-2 ${votedItems.includes(opportunity.id) ? 'text-igl-purple' : ''}`}
                            onClick={() => handleVote(opportunity.id)}
                          >
                            <ThumbsUp size={18} className={votedItems.includes(opportunity.id) ? 'fill-igl-purple' : ''} />
                            <span className="ml-1">{opportunity.votes}</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Vote for this opportunity</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    {/* Comments */}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Link to={`/co-creation/${opportunity.id}#comments`}>
                            <Button variant="ghost" size="sm" className="px-2">
                              <MessageSquare size={18} />
                              <span className="ml-1">{opportunity.comments}</span>
                            </Button>
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent>View comments</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  
                  <div className="flex space-x-1">
                    {/* Share dropdown */}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="px-2">
                                <Share2 size={18} />
                                <span className="ml-1">{opportunity.shares}</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem onClick={() => handleShare(opportunity.id, "LinkedIn")}>
                                LinkedIn
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleShare(opportunity.id, "X / Twitter")}>
                                X / Twitter
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleShare(opportunity.id, "WeChat")}>
                                WeChat
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleShare(opportunity.id, "Instagram")}>
                                Instagram
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleShare(opportunity.id, "TikTok")}>
                                TikTok
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleShare(opportunity.id, "WhatsApp")}>
                                WhatsApp
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TooltipTrigger>
                        <TooltipContent>Share this opportunity</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    
                    {/* Bookmark button */}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`px-2 ${bookmarkedItems.includes(opportunity.id) ? 'text-igl-purple' : ''}`}
                            onClick={() => handleBookmark(opportunity.id)}
                          >
                            <BookmarkPlus size={18} className={bookmarkedItems.includes(opportunity.id) ? 'fill-igl-purple' : ''} />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Bookmark this opportunity</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default TendersList;
