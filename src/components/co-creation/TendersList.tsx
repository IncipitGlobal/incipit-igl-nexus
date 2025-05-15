
import React from "react";
import { Link } from "react-router-dom";
import { Tag, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
    description: "Seeking partners to co-brand a limited edition collection inspired by classic automotive designs from the 1960s."
  },
  {
    id: "2",
    title: "Digital Art NFT Competition",
    type: "competition",
    category: "art",
    country: "global",
    prize: "over100k",
    organization: "Incipit Global",
    deadline: "2025-07-15",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=400",
    featured: false,
    description: "Global competition for digital artists to create NFT collections that will be featured across Incipit Global platforms."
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
    description: "Seeking innovative wellness product concepts for co-development with established wellness brands."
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
    description: "Partner with leading museums for a traveling exhibition showcasing the intersection of technology and traditional art."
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
    description: "Create original characters that could be featured in upcoming game titles with royalty agreements."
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
    description: "Opportunity for tech startups to co-brand products with established industry leaders."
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
  // Filter opportunities based on selected filters
  const filteredOpportunities = MOCK_OPPORTUNITIES.filter(opp => {
    if (typeFilter && opp.type !== typeFilter) return false;
    if (countryFilter && opp.country !== countryFilter) return false;
    if (categoryFilter && opp.category !== categoryFilter) return false;
    if (prizeFilter && opp.prize !== prizeFilter) return false;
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
            <Link to={`/co-creation/${opportunity.id}`} key={opportunity.id}>
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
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
                
                <CardFooter className="flex justify-between items-center pt-2">
                  <span className="text-sm text-gray-500">
                    Deadline: {new Date(opportunity.deadline).toLocaleDateString()}
                  </span>
                  <Button variant="ghost" size="sm" className="text-igl-purple">
                    View details <ArrowRight size={16} className="ml-1" />
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default TendersList;
