
import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  BookmarkX, 
  Scale, 
  Users, 
  DollarSign,
  BarChart, 
  Globe,
  ChevronDown,
  ChevronUp,
  Share2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
} from "recharts";

interface IPData {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
  isVerified: boolean;
  location: string;
  owner: string;
  type: string;
  subCategory: string;
  tags: string[];
  marketValue: string;
  bookmarks: number;
  shares: number;
  isBookmarked: boolean;
}

interface IPAIIntelligenceProps {
  ip: IPData;
  onBack: () => void;
}

// Sample fan data for the chart
const fanTrendsData = [
  { month: "Jan", fans: 980 },
  { month: "Feb", fans: 1020 },
  { month: "Mar", fans: 1050 },
  { month: "Apr", fans: 1100 },
  { month: "May", fans: 1250 },
  { month: "Jun", fans: 1320 },
  { month: "Jul", fans: 1500 },
  { month: "Aug", fans: 1620 },
  { month: "Sep", fans: 1750 },
  { month: "Oct", fans: 1850 },
  { month: "Nov", fans: 1920 },
  { month: "Dec", fans: 2100 },
];

// Sample related IPs data
const relatedIPs = [
  {
    id: "rel-ip-001",
    name: "DeGlass Crystal Collection",
    image: "https://images.unsplash.com/photo-1617038260897-43413db19020?auto=format&fit=crop&w=800&q=80",
    tags: ["Art & Design", "Home Decor"],
    rank: 220
  },
  {
    id: "rel-ip-002",
    name: "Luminous Pendant Series",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80",
    tags: ["Clothing & Jewelry", "Fashion Accessories"],
    rank: 185
  },
  {
    id: "rel-ip-003",
    name: "Silver Weave Pattern",
    image: "https://images.unsplash.com/photo-1598560917505-59c995ff29ac?auto=format&fit=crop&w=800&q=80",
    tags: ["Art & Design", "Textiles"],
    rank: 310
  }
];

const IPAIIntelligence: React.FC<IPAIIntelligenceProps> = ({ ip, onBack }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isOpinionExpanded, setIsOpinionExpanded] = React.useState(false);
  
  const handleRemoveBookmark = () => {
    toast({
      title: "Removed from bookmarks",
      description: `${ip.name} has been removed from your bookmarks.`,
    });
  };

  const handleCompareIPs = () => {
    toast({
      title: "IP Comparison",
      description: "Opening IP Comparison view.",
    });
  };
  
  const handleShare = (platform: string) => {
    toast({
      title: `Shared on ${platform}`,
      description: `${ip.name} AI analysis has been shared on ${platform}.`,
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* IP Intelligence Main Content */}
      <div className="w-full lg:w-3/4">
        {/* Back Button and Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <div className="flex items-center mb-6">
            <Button variant="ghost" size="icon" onClick={onBack} className="mr-4">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{ip.name} - AI Intelligence</h1>
              <p className="text-gray-500 dark:text-gray-400">AI-powered insights and analytics</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleCompareIPs}>
                IP Comparison
              </Button>
              <Button variant="outline" onClick={handleRemoveBookmark}>
                <BookmarkX className="mr-2 h-4 w-4" />
                Remove Bookmark
              </Button>
            </div>
          </div>
          
          {/* IP Preview Details */}
          <div className="flex items-center">
            <div className="w-24 h-24 rounded-lg overflow-hidden mr-4">
              <img src={ip.image} alt={ip.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                {ip.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="bg-igl-purple/10 text-igl-purple">
                    {tag}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 max-w-2xl">
                {ip.description}
              </p>
            </div>
          </div>
        </div>
        
        {/* AI Analytics Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500 font-normal">IP Position in Incipit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline justify-between">
                <div className="text-3xl font-bold">350</div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Exceeds 75%
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Based on engagement, sales, and overall traction
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500 font-normal">Number of Fans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline justify-between">
                <div className="text-3xl font-bold">2,150</div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Top 15%
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Steady growth over the last 6 months
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-gray-500 font-normal">Sales (Last Year)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline justify-between">
                <div className="text-3xl font-bold">$145,750</div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Top 10%
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                25% increase compared to previous year
              </p>
            </CardContent>
          </Card>
        </div>
        
        {/* Public Opinion Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Public Opinion Trends</h2>
          
          <Collapsible 
            open={isOpinionExpanded} 
            onOpenChange={setIsOpinionExpanded}
            className="border rounded-lg p-4"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <p className="text-gray-600 dark:text-gray-300">
                  This IP has received overwhelmingly positive reception in the jewelry and accessories market. Industry reviews highlight the exceptional craftsmanship and design innovation. Consumer feedback emphasizes the unique aesthetic and quality materials used in production.
                </p>
                <p className="text-sm text-gray-500">
                  Last updated: 2 months ago
                </p>
              </div>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm">
                  {isOpinionExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </CollapsibleTrigger>
            </div>
            
            <CollapsibleContent className="mt-4 space-y-4">
              <div className="border-t pt-4">
                <h3 className="font-medium mb-2">Market Sentiment Analysis</h3>
                <div className="flex gap-4">
                  <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-md p-3">
                    <h4 className="text-sm font-medium">Positive</h4>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 h-2 mt-2 rounded-full">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: "78%" }}></div>
                    </div>
                    <p className="text-sm mt-1">78%</p>
                  </div>
                  
                  <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-md p-3">
                    <h4 className="text-sm font-medium">Neutral</h4>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 h-2 mt-2 rounded-full">
                      <div className="bg-gray-400 h-2 rounded-full" style={{ width: "17%" }}></div>
                    </div>
                    <p className="text-sm mt-1">17%</p>
                  </div>
                  
                  <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-md p-3">
                    <h4 className="text-sm font-medium">Negative</h4>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 h-2 mt-2 rounded-full">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: "5%" }}></div>
                    </div>
                    <p className="text-sm mt-1">5%</p>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-medium mb-2">Key Positive Attributes</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  <div className="bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 p-2 rounded-md text-center text-sm">
                    Design Quality
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 p-2 rounded-md text-center text-sm">
                    Craftsmanship
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 p-2 rounded-md text-center text-sm">
                    Material Quality
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 p-2 rounded-md text-center text-sm">
                    Industry Recognition
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h3 className="font-medium mb-2">Areas for Improvement</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 p-2 rounded-md text-center text-sm">
                    Price Point
                  </div>
                  <div className="bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 p-2 rounded-md text-center text-sm">
                    Market Reach
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
        
        {/* Navigation Tabs */}
        <Tabs defaultValue="analytics" className="w-full">
          <TabsList className="w-full grid grid-cols-5">
            <TabsTrigger value="overview">IP Overview</TabsTrigger>
            <TabsTrigger value="analytics">AI Analytics</TabsTrigger>
            <TabsTrigger value="derivatives">Derivatives Market</TabsTrigger>
            <TabsTrigger value="sentiment">Social Sentiment</TabsTrigger>
            <TabsTrigger value="news">Worldwide News</TabsTrigger>
          </TabsList>
          
          <TabsContent value="analytics" className="py-4 space-y-6">
            {/* Fan Trends Graph */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Fan Growth Trends</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={fanTrendsData}
                      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="fanColorGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#8884d8" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <RechartsTooltip />
                      <Area
                        type="monotone"
                        dataKey="fans"
                        name="Fans"
                        stroke="#8884d8"
                        fillOpacity={1}
                        fill="url(#fanColorGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            {/* Data Interpretation */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4">AI Data Interpretation</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-4 border-b">
                  <div className="bg-igl-purple bg-opacity-10 p-3 rounded-full">
                    <BarChart className="h-5 w-5 text-igl-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium">Fan Growth Analysis</h4>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Fan base has increased by 114% over the last 12 months, with the most significant growth in Q4. This growth rate exceeds the category average by 47%.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 pb-4 border-b">
                  <div className="bg-igl-purple bg-opacity-10 p-3 rounded-full">
                    <Users className="h-5 w-5 text-igl-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium">Audience Demographics</h4>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Primary audience consists of adults aged 25-45 (65%), with strong interest in luxury goods and sustainable products. Female demographic represents 72% of the fan base.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 pb-4 border-b">
                  <div className="bg-igl-purple bg-opacity-10 p-3 rounded-full">
                    <DollarSign className="h-5 w-5 text-igl-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium">Market Performance</h4>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Sales have consistently outperformed market expectations in the jewelry category. Price point is optimized for the target demographic, with strong margins maintained.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-igl-purple bg-opacity-10 p-3 rounded-full">
                    <Globe className="h-5 w-5 text-igl-purple" />
                  </div>
                  <div>
                    <h4 className="font-medium">Regional Performance</h4>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      Strongest markets are North America (42%) and Europe (35%), with emerging growth in Asia-Pacific (18%). Potential for expansion in Middle Eastern luxury markets identified.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* AI Recommendation */}
            <div className="bg-gradient-to-r from-igl-purple/20 to-igl-blue/20 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-2">AI Strategic Recommendations</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>Consider expanding into complementary product categories such as earrings and necklaces to leverage brand equity.</li>
                <li>Explore co-branding opportunities with luxury fashion brands to increase market reach.</li>
                <li>Increase digital marketing presence on platforms where core demographics have shown high engagement.</li>
                <li>Develop limited edition seasonal variants to drive recurring sales from established fan base.</li>
              </ul>
            </div>
          </TabsContent>
          
          <TabsContent value="overview" className="py-4">
            <div className="text-center py-20">
              <p className="text-gray-500">Select the AI Analytics tab to view detailed insights.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="derivatives" className="py-4">
            <div className="text-center py-20">
              <p className="text-gray-500">Select the AI Analytics tab to view detailed insights.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="sentiment" className="py-4">
            <div className="text-center py-20">
              <p className="text-gray-500">Select the AI Analytics tab to view detailed insights.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="news" className="py-4">
            <div className="text-center py-20">
              <p className="text-gray-500">Select the AI Analytics tab to view detailed insights.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Right Sidebar - Related IPs */}
      <div className="w-full lg:w-1/4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 sticky top-24">
          <h3 className="font-semibold text-lg mb-4">Related IPs by AI</h3>
          
          <ScrollArea className="h-[500px] pr-4">
            <div className="space-y-4">
              {relatedIPs.map((relatedIP) => (
                <div 
                  key={relatedIP.id} 
                  className="flex items-start gap-3 pb-4 border-b last:border-b-0 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 p-2 rounded-md transition-colors"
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
                      <Scale className="h-3 w-3 mr-1" />
                      IP Rank: {relatedIP.rank}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <div className="mt-6 pt-4 border-t">
            <h4 className="font-medium mb-3 text-sm">Share This Analysis</h4>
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
              
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={() => handleShare("Download")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-download" viewBox="0 0 16 16">
                        <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                        <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
                      </svg>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Download Report</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPAIIntelligence;
