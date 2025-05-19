
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Card, 
  CardContent, 
  CardDescription,
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen,
  Search, 
  FileText, 
  Settings, 
  Shield, 
  DollarSign, 
  CheckCircle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const KnowledgeBase = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = [
    { id: "all", label: "All Articles" },
    { id: "tokenization", label: "IP Tokenization" },
    { id: "legal", label: "Legal & Compliance" },
    { id: "technical", label: "Technical Guides" },
    { id: "financials", label: "Financials" },
  ];
  
  const articles = [
    {
      id: "tokenization-basics",
      title: "Tokenization Basics: A Complete Guide",
      description: "Learn the fundamentals of IP tokenization and how to get started with your first token.",
      category: "tokenization",
      readingTime: "8 min read",
      updated: "2025-04-15",
      featured: true,
      slug: "tokenization-basics"
    },
    {
      id: "agreement-builder-guide",
      title: "How to Use the Agreement Builder",
      description: "A step-by-step guide to creating tokenized IP agreements efficiently.",
      category: "tokenization",
      readingTime: "5 min read",
      updated: "2025-05-10",
      featured: true,
      slug: "agreement-builder-guide"
    },
    {
      id: "legal-considerations",
      title: "Legal Considerations for Tokenized IP",
      description: "Important legal aspects to consider when tokenizing intellectual property.",
      category: "legal",
      readingTime: "12 min read",
      updated: "2025-05-01",
      featured: false,
      slug: "legal-considerations"
    },
    {
      id: "tax-implications",
      title: "Tax Implications of IP Tokenization",
      description: "Understanding how tokenized IP is taxed across different jurisdictions.",
      category: "financials",
      readingTime: "10 min read",
      updated: "2025-04-28",
      featured: false,
      slug: "tax-implications"
    },
    {
      id: "revenue-models",
      title: "Revenue Models for Tokenized IP",
      description: "Explore different ways to monetize your tokenized intellectual property.",
      category: "financials",
      readingTime: "7 min read",
      updated: "2025-05-12",
      featured: true,
      slug: "revenue-models"
    },
    {
      id: "compliance-checklist",
      title: "Compliance Checklist for IP Tokenization",
      description: "Ensure your tokenized IP meets all regulatory requirements with this checklist.",
      category: "legal",
      readingTime: "6 min read",
      updated: "2025-05-08",
      featured: false,
      slug: "compliance-checklist"
    },
    {
      id: "technical-implementation",
      title: "Technical Implementation Guide",
      description: "Technical aspects of implementing tokenized IP on blockchain platforms.",
      category: "technical",
      readingTime: "15 min read",
      updated: "2025-04-20",
      featured: false,
      slug: "technical-implementation"
    },
    {
      id: "integration-apis",
      title: "API Integration for Tokenized IP",
      description: "How to integrate your tokenized IP with various platforms using APIs.",
      category: "technical",
      readingTime: "9 min read",
      updated: "2025-05-05",
      featured: false,
      slug: "integration-apis"
    },
    {
      id: "token-allocation",
      title: "Token Allocation Strategies",
      description: "Best practices for allocating tokens among stakeholders.",
      category: "tokenization",
      readingTime: "8 min read",
      updated: "2025-05-03",
      featured: false,
      slug: "token-allocation"
    },
    {
      id: "rights-governance",
      title: "Rights and Governance Models",
      description: "Understanding various governance models for tokenized IP.",
      category: "tokenization",
      readingTime: "11 min read",
      updated: "2025-04-25",
      featured: false,
      slug: "rights-governance"
    },
  ];
  
  const featuredArticles = articles.filter(article => article.featured);
  
  const filteredArticles = (category: string) => {
    let filtered = category === "all" 
      ? articles 
      : articles.filter(article => article.category === category);
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        article => 
          article.title.toLowerCase().includes(query) || 
          article.description.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  };
  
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
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground">
            Find guides, tutorials, and resources about IP tokenization
          </p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 w-full"
          />
        </div>
      </div>
      
      {/* Featured Articles */}
      {!searchQuery && (
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredArticles.map(article => (
              <Link to={`/dashboard/knowledge-base/${article.slug}`} key={article.id}>
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge className={`${getCategoryColor(article.category)} mb-2`}>
                        <span className="flex items-center gap-1">
                          {getCategoryIcon(article.category)}
                          {categories.find(c => c.id === article.category)?.label}
                        </span>
                      </Badge>
                      <CheckCircle className="h-5 w-5 text-purple-500" />
                    </div>
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="line-clamp-2">
                      {article.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="text-xs text-muted-foreground pt-0 flex justify-between">
                    <span>{article.readingTime}</span>
                    <span>Updated: {article.updated}</span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
      
      {/* All Articles */}
      <Tabs defaultValue="all" className="space-y-4">
        <div className="overflow-auto">
          <TabsList className="mb-2">
            {categories.map(category => (
              <TabsTrigger key={category.id} value={category.id}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        
        {categories.map(category => (
          <TabsContent key={category.id} value={category.id} className="space-y-4">
            {filteredArticles(category.id).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredArticles(category.id).map(article => (
                  <Link to={`/dashboard/knowledge-base/${article.slug}`} key={article.id}>
                    <div className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`p-2 rounded-md ${getCategoryColor(article.category)}`}>
                        {getCategoryIcon(article.category)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{article.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {article.description}
                        </p>
                        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                          <span>{article.readingTime}</span>
                          <span>Updated: {article.updated}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <BookOpen className="mx-auto h-10 w-10 text-muted-foreground mb-2" />
                <h3 className="text-lg font-medium">No articles found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery ? "Try adjusting your search query." : "We'll add more content soon!"}
                </p>
                {searchQuery && (
                  <Button variant="outline" onClick={() => setSearchQuery("")}>
                    Clear Search
                  </Button>
                )}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default KnowledgeBase;
