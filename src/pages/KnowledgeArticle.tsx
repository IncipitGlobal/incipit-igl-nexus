
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft,
  BookOpen, 
  FileText, 
  Settings, 
  Shield, 
  DollarSign, 
  Share2,
  ThumbsUp,
  Bookmark,
  Printer
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const KnowledgeArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Mock article data - in a real app, this would come from an API
  const articles = {
    "tokenization-basics": {
      title: "Tokenization Basics: A Complete Guide",
      category: "tokenization",
      readingTime: "8 min read",
      updated: "2025-04-15",
      author: "Alex Johnson",
      authorRole: "IP Tokenization Specialist",
      content: `
        <h2>What is IP Tokenization?</h2>
        <p>IP tokenization is the process of creating digital tokens that represent ownership or rights to intellectual property assets. These tokens are typically created on a blockchain, making them transparent, traceable, and tradable.</p>
        
        <h2>Benefits of Tokenizing IP</h2>
        <p>Tokenizing intellectual property offers numerous benefits:</p>
        <ul>
          <li><strong>Liquidity:</strong> Traditional IP assets can be difficult to divide and trade. Tokenization allows for fractional ownership, making IP more liquid.</li>
          <li><strong>Transparency:</strong> Blockchain records provide clear ownership history and rights allocation.</li>
          <li><strong>Efficiency:</strong> Smart contracts can automate royalty payments and licensing agreements.</li>
          <li><strong>Broader Investment Base:</strong> Fractional ownership allows more people to invest in valuable IP.</li>
          <li><strong>Global Reach:</strong> Digital tokens can be traded globally, opening up international markets.</li>
        </ul>
        
        <h2>How to Tokenize Your IP</h2>
        <p>The process of tokenizing your intellectual property involves several key steps:</p>
        <ol>
          <li><strong>Legal Preparation:</strong> Ensure you have clear ownership of the IP and understand legal implications.</li>
          <li><strong>Token Design:</strong> Determine the token economics, including total supply, distribution, and utilities.</li>
          <li><strong>Technical Implementation:</strong> Select a blockchain platform and create your token.</li>
          <li><strong>Governance Structure:</strong> Establish rules for decision-making regarding the tokenized IP.</li>
          <li><strong>Launch and Distribution:</strong> Release your tokens according to your distribution plan.</li>
        </ol>
        
        <h2>Key Considerations</h2>
        <p>Before tokenizing your IP, consider the following factors:</p>
        <ul>
          <li><strong>Regulatory Compliance:</strong> Different jurisdictions have different regulations regarding digital tokens.</li>
          <li><strong>IP Valuation:</strong> Determining a fair value for your IP is crucial for token pricing.</li>
          <li><strong>Revenue Model:</strong> How will token holders benefit financially from the IP?</li>
          <li><strong>Security:</strong> Ensuring the security of your blockchain implementation and smart contracts.</li>
        </ul>
        
        <h2>Tools and Platforms</h2>
        <p>Several platforms can help you tokenize your IP:</p>
        <ul>
          <li><strong>Incipit:</strong> Our platform offers end-to-end solutions for IP tokenization.</li>
          <li><strong>Ethereum:</strong> A popular blockchain for creating tokens with smart contract functionality.</li>
          <li><strong>Polygon:</strong> A Layer 2 solution that offers lower transaction costs.</li>
        </ul>
        
        <h2>Case Studies</h2>
        <p>Let's look at some successful examples of IP tokenization:</p>
        <ul>
          <li><strong>Digital Art:</strong> Artists have tokenized their artwork as NFTs, allowing collectors to own verifiable digital pieces.</li>
          <li><strong>Music Royalties:</strong> Musicians have tokenized future royalty streams, giving fans and investors partial ownership.</li>
          <li><strong>Patents:</strong> Some companies have tokenized patents, allowing for fractional investment in valuable technological innovations.</li>
        </ul>
        
        <h2>Getting Started with Incipit</h2>
        <p>To start tokenizing your IP with Incipit:</p>
        <ol>
          <li>Create an account on our platform</li>
          <li>Upload your IP documentation</li>
          <li>Use our Agreement Builder to create a tokenization agreement</li>
          <li>Set up your token parameters</li>
          <li>Launch your token to investors or fans</li>
        </ol>
      `,
      relatedArticles: [
        "agreement-builder-guide", 
        "token-allocation", 
        "rights-governance"
      ]
    },
    "agreement-builder-guide": {
      title: "How to Use the Agreement Builder",
      category: "tokenization",
      readingTime: "5 min read",
      updated: "2025-05-10",
      author: "Maria Chen",
      authorRole: "Legal Tech Specialist",
      content: `
        <h2>Introduction to the Agreement Builder</h2>
        <p>The Agreement Builder is a tool designed to simplify the process of creating legal agreements for tokenized IP. This guide will walk you through using this powerful tool effectively.</p>
        
        <h2>Getting Started</h2>
        <p>To access the Agreement Builder, navigate to the "Agreement Builder" section in your dashboard. The tool is divided into several steps, each focusing on a specific aspect of your agreement.</p>

        <h2>Step 1: General Information</h2>
        <p>Begin by entering basic information about your IP:</p>
        <ul>
          <li>IP Name: The official name of your intellectual property</li>
          <li>Country: The jurisdiction governing the agreement</li>
          <li>IP Type: Select from categories like artwork, music, patent, etc.</li>
          <li>Primary Owner: The main rights holder</li>
          <li>Token Details: Symbol and supply information</li>
          <li>Expiry: Whether the token has an expiration date</li>
        </ul>
        
        <h2>Step 2: Co-Branded Partnership</h2>
        <p>If your IP involves multiple brands or entities:</p>
        <ul>
          <li>Enable co-branding if applicable</li>
          <li>Add up to 4 co-brand partners</li>
          <li>Specify contribution types for each partner</li>
          <li>Describe the nature of the partnership</li>
        </ul>
        
        <h2>Step 3: Token Allocation</h2>
        <p>Define how tokens will be distributed:</p>
        <ul>
          <li>Set allocation percentages for each brand/entity</li>
          <li>Establish revenue sharing proportions</li>
          <li>Determine royalty splits for primary and secondary sales</li>
          <li>Select monetization methods and payment schedules</li>
          <li>Configure token transfer rules</li>
        </ul>
        
        <h2>Step 4: Rights & Governance</h2>
        <p>Establish the management structure and rules:</p>
        <ul>
          <li>Designate rights managers</li>
          <li>Define licensing control mechanisms</li>
          <li>Set branding usage guidelines</li>
          <li>Configure voting rights for token holders</li>
          <li>Determine sublicensing permissions</li>
        </ul>
        
        <h2>Step 5: Reporting & Monitoring</h2>
        <p>Set up tracking and compliance mechanisms:</p>
        <ul>
          <li>Enable fan metrics tracking if desired</li>
          <li>Configure sales tracking integration</li>
          <li>Upload supporting documentation</li>
          <li>Accept terms and conditions</li>
        </ul>
        
        <h2>Step 6: Review & Generate</h2>
        <p>The final step allows you to:</p>
        <ul>
          <li>Review all entered information</li>
          <li>Make any necessary adjustments</li>
          <li>Generate the final agreement document</li>
          <li>Download or share the completed agreement</li>
        </ul>
        
        <h2>Tips for Success</h2>
        <ul>
          <li>Consult legal experts before finalizing agreements</li>
          <li>Ensure all parties have reviewed the document</li>
          <li>Keep a secure backup of all generated agreements</li>
          <li>Consider using the AI Assistant for suggestions</li>
        </ul>
      `,
      relatedArticles: [
        "tokenization-basics", 
        "legal-considerations", 
        "rights-governance"
      ]
    }
  };
  
  const getArticleContent = () => {
    if (slug && slug in articles) {
      return articles[slug as keyof typeof articles];
    }
    return null;
  };
  
  const article = getArticleContent();
  
  if (!article) {
    return (
      <div className="text-center py-20">
        <BookOpen className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Article Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The article you're looking for doesn't exist or may have been removed.
        </p>
        <Button onClick={() => navigate("/dashboard/knowledge-base")}>
          <ChevronLeft className="mr-2 h-4 w-4" /> Back to Knowledge Base
        </Button>
      </div>
    );
  }
  
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "tokenization":
        return <Shield className="w-4 h-4" />;
      case "legal":
        return <FileText className="w-4 h-4" />;
      case "technical":
        return <Settings className="w-4 h-4" />;
      case "financials":
        return <DollarSign className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch(category) {
      case "tokenization":
        return "bg-purple-100 text-purple-800";
      case "legal":
        return "bg-blue-100 text-blue-800";
      case "technical":
        return "bg-gray-100 text-gray-800";
      case "financials":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  
  const getCategoryName = (category: string) => {
    switch(category) {
      case "tokenization":
        return "IP Tokenization";
      case "legal":
        return "Legal & Compliance";
      case "technical":
        return "Technical Guides";
      case "financials":
        return "Financials";
      default:
        return "General";
    }
  };
  
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied!",
      description: "Article link has been copied to clipboard.",
      duration: 3000,
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate("/dashboard/knowledge-base")}
          className="text-muted-foreground"
        >
          <ChevronLeft className="mr-1 h-4 w-4" /> Knowledge Base
        </Button>
        <span className="text-muted-foreground">•</span>
        <Badge className={getCategoryColor(article.category)}>
          <div className="flex items-center gap-1">
            {getCategoryIcon(article.category)}
            {getCategoryName(article.category)}
          </div>
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-6">{article.title}</h1>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mb-4">
              <div>By {article.author}, {article.authorRole}</div>
              <span className="hidden md:inline">•</span>
              <div>{article.readingTime}</div>
              <span className="hidden md:inline">•</span>
              <div>Updated: {article.updated}</div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="mr-1 h-4 w-4" /> Share
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark className="mr-1 h-4 w-4" /> Save
              </Button>
              <Button variant="outline" size="sm">
                <Printer className="mr-1 h-4 w-4" /> Print
              </Button>
              <Button variant="ghost" size="sm">
                <ThumbsUp className="mr-1 h-4 w-4" /> Helpful
              </Button>
            </div>
          </div>
          
          <Separator />
          
          <div className="prose prose-sm md:prose-base max-w-none" dangerouslySetInnerHTML={{ __html: article.content }}></div>
        </div>
        
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Related Articles</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {article.relatedArticles.map(relatedSlug => {
                const relatedArticle = articles[relatedSlug as keyof typeof articles];
                if (!relatedArticle) return null;
                
                return (
                  <Link
                    key={relatedSlug}
                    to={`/dashboard/knowledge-base/${relatedSlug}`}
                    className="p-2 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    <h4 className="font-medium text-sm">{relatedArticle.title}</h4>
                    <div className="text-xs text-muted-foreground mt-1">
                      {relatedArticle.readingTime}
                    </div>
                  </Link>
                );
              })}
              
              <div className="pt-2 mt-2 border-t">
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/dashboard/knowledge-base">
                    <ChevronLeft className="mr-1 h-4 w-4" /> Back to all articles
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeArticle;
