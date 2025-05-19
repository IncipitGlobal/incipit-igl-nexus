
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search, Book, BookOpen, FileText, HelpCircle, Code, Users, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

const KnowledgeBase = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Sample knowledge base articles
  const articles = [
    {
      id: "kb-1",
      title: "Getting Started with IP Registration",
      description: "Learn how to register and protect your intellectual property assets.",
      category: "guides",
      tags: ["ip", "registration", "beginners"],
      readTime: 5,
      slug: "getting-started-with-ip-registration"
    },
    {
      id: "kb-2",
      title: "Understanding Smart Contracts for IP Licensing",
      description: "A comprehensive guide on how smart contracts work for intellectual property licensing agreements.",
      category: "technical",
      tags: ["smart-contracts", "licensing", "blockchain"],
      readTime: 8,
      slug: "understanding-smart-contracts-for-ip-licensing"
    },
    {
      id: "kb-3",
      title: "How to Create a Tokenized IP",
      description: "Step-by-step guide to creating, fractionalizing, and monetizing your IP as tokens.",
      category: "guides",
      tags: ["tokenization", "monetization"],
      readTime: 7,
      slug: "how-to-create-tokenized-ip"
    },
    {
      id: "kb-4",
      title: "Best Practices for IP Security",
      description: "Learn how to secure your intellectual property in the digital age.",
      category: "guides",
      tags: ["security", "protection", "best-practices"],
      readTime: 6,
      slug: "best-practices-for-ip-security"
    },
    {
      id: "kb-5",
      title: "Introduction to the Agreement Builder",
      description: "Learn how to use the Agreement Builder tool to create customized IP agreements.",
      category: "tutorials",
      tags: ["agreements", "contracts", "builder"],
      readTime: 4,
      slug: "introduction-to-agreement-builder"
    },
    {
      id: "kb-6",
      title: "API Documentation for Developers",
      description: "Technical documentation for developers integrating with our platform.",
      category: "technical",
      tags: ["api", "development", "integration"],
      readTime: 10,
      slug: "api-documentation-for-developers"
    },
    {
      id: "kb-7",
      title: "Revenue Sharing Models Explained",
      description: "Different approaches to revenue sharing for co-created and licensed IP.",
      category: "business",
      tags: ["revenue", "monetization", "business-models"],
      readTime: 6,
      slug: "revenue-sharing-models-explained"
    },
    {
      id: "kb-8",
      title: "Co-Creation Best Practices",
      description: "How to effectively collaborate on IP creation with multiple stakeholders.",
      category: "business",
      tags: ["co-creation", "collaboration", "partnerships"],
      readTime: 5,
      slug: "co-creation-best-practices"
    },
    {
      id: "kb-9",
      title: "Troubleshooting Common Issues",
      description: "Solutions to common problems users encounter on the platform.",
      category: "tutorials",
      tags: ["troubleshooting", "support", "help"],
      readTime: 4,
      slug: "troubleshooting-common-issues"
    },
    {
      id: "kb-10",
      title: "IGL Token Economy",
      description: "Understanding how the IGL token works within the ecosystem.",
      category: "guides",
      tags: ["tokens", "igl", "economy"],
      readTime: 7,
      slug: "igl-token-economy"
    }
  ];
  
  // Filter articles based on search query and active category
  const filteredArticles = articles.filter(article => {
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategory === "all" || article.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  // Group articles by category for featured sections
  const featuredArticles = {
    guides: articles.filter(a => a.category === "guides").slice(0, 3),
    technical: articles.filter(a => a.category === "technical").slice(0, 3),
    business: articles.filter(a => a.category === "business").slice(0, 3),
    tutorials: articles.filter(a => a.category === "tutorials").slice(0, 3)
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "guides": return <BookOpen className="h-5 w-5" />;
      case "technical": return <Code className="h-5 w-5" />;
      case "business": return <Lightbulb className="h-5 w-5" />;
      case "tutorials": return <FileText className="h-5 w-5" />;
      default: return <HelpCircle className="h-5 w-5" />;
    }
  };

  return (
    <div className="container py-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-900">Knowledge Base</h1>
        <p className="text-gray-500">Find answers to your questions about our platform</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
        <Input
          className="pl-12 py-6 text-lg shadow-sm"
          placeholder="Search knowledge base..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="flex w-full overflow-x-auto justify-start border-b pb-px mb-6">
          <TabsTrigger value="all" className="flex items-center gap-1.5">
            <Book className="h-4 w-4" />
            <span>All</span>
          </TabsTrigger>
          <TabsTrigger value="guides" className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            <span>Guides</span>
          </TabsTrigger>
          <TabsTrigger value="technical" className="flex items-center gap-1.5">
            <Code className="h-4 w-4" />
            <span>Technical</span>
          </TabsTrigger>
          <TabsTrigger value="business" className="flex items-center gap-1.5">
            <Lightbulb className="h-4 w-4" />
            <span>Business</span>
          </TabsTrigger>
          <TabsTrigger value="tutorials" className="flex items-center gap-1.5">
            <FileText className="h-4 w-4" />
            <span>Tutorials</span>
          </TabsTrigger>
        </TabsList>

        {searchQuery ? (
          // Search results display
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Search Results ({filteredArticles.length})</h2>
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredArticles.map((article) => (
                  <Link to={`/dashboard/knowledge-base/${article.slug}`} key={article.id}>
                    <Card className="h-full hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">{article.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-500 line-clamp-2">{article.description}</p>
                      </CardContent>
                      <CardFooter className="flex justify-between items-center pt-0">
                        <Badge variant="outline" className="flex items-center gap-1">
                          {getCategoryIcon(article.category)}
                          <span className="capitalize">{article.category}</span>
                        </Badge>
                        <span className="text-xs text-gray-500">{article.readTime} min read</span>
                      </CardFooter>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <HelpCircle className="h-12 w-12 text-gray-300 mb-4" />
                  <h3 className="text-xl font-semibold">No Results Found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          // Default view with featured articles
          <TabsContent value="all" className="space-y-8">
            {Object.entries(featuredArticles).map(([category, articles]) => (
              <div key={category} className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    {getCategoryIcon(category)}
                    <span className="capitalize">{category}</span>
                  </h2>
                  <Button variant="link" asChild>
                    <Link to={`?category=${category}`} onClick={() => setActiveCategory(category)}>
                      View All
                    </Link>
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {articles.map((article) => (
                    <Link to={`/dashboard/knowledge-base/${article.slug}`} key={article.id}>
                      <Card className="h-full hover:shadow-md transition-shadow">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg">{article.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-500 line-clamp-2">{article.description}</p>
                        </CardContent>
                        <CardFooter className="flex justify-between items-center pt-0">
                          <div className="flex flex-wrap gap-1">
                            {article.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">{article.readTime} min read</span>
                        </CardFooter>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>
        )}

        {/* Category-specific tabs */}
        {["guides", "technical", "business", "tutorials"].map((category) => (
          <TabsContent key={category} value={category} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredArticles.map((article) => (
                <Link to={`/dashboard/knowledge-base/${article.slug}`} key={article.id}>
                  <Card className="h-full hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-500 line-clamp-2">{article.description}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center pt-0">
                      <div className="flex flex-wrap gap-1">
                        {article.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">{article.readTime} min read</span>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default KnowledgeBase;
