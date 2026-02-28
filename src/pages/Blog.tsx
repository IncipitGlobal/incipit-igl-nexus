
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, Eye, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useContentArticles } from "@/hooks/useContentMagazine";
import { format } from "date-fns";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: articles, isLoading } = useContentArticles({
    status: "published",
    search: searchQuery || undefined,
    category: selectedCategory !== "all" ? selectedCategory : undefined,
  });

  // Extract unique categories from articles
  const categories = ["all", ...Array.from(new Set(
    (articles || []).flatMap(a => a.categories || []).filter(Boolean)
  ))];

  const featuredPost = articles?.[0];
  const otherPosts = articles?.slice(1) || [];

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    try { return format(new Date(dateStr), "MMM d, yyyy"); } catch { return dateStr; }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Incipit Global Magazine</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Insights, guides, and success stories from the world of intellectual property monetization and digital licensing.
            </p>
          </div>
          
          {/* Featured post */}
          {isLoading ? (
            <Skeleton className="w-full h-[400px] rounded-xl mb-16" />
          ) : featuredPost && (
            <div className="mb-16">
              <div className="rounded-xl overflow-hidden shadow-lg relative">
                <Link to={`/blog/${featuredPost.slug || featuredPost.id}`} className="block">
                  <div className="relative">
                    <img 
                      src={featuredPost.featured_image_url || "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80"} 
                      alt={featuredPost.title} 
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-80"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                      <div className="flex items-center gap-2 mb-4 flex-wrap">
                        <span className="bg-primary px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground">Featured</span>
                        {featuredPost.categories?.map(cat => (
                          <Badge key={cat} variant="secondary" className="bg-white/20 text-white border-0">{cat}</Badge>
                        ))}
                      </div>
                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
                        {featuredPost.title}
                      </h2>
                      <p className="text-sm md:text-base opacity-90 mb-4 max-w-3xl line-clamp-2">
                        {featuredPost.summary}
                      </p>
                      <div className="flex items-center gap-4 text-sm opacity-80">
                        <span>{featuredPost.author_name || "Editorial Team"}</span>
                        <span>•</span>
                        <span>{formatDate(featuredPost.published_at)}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {featuredPost.view_count}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          )}
          
          {/* Filter and search */}
          <div className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="col-span-1">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-1 md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search articles..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
          
          {/* Blog posts grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-48 w-full rounded-xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPosts.map((post) => (
                <div 
                  key={post.id} 
                  className="bg-card rounded-xl overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg border"
                >
                  <Link to={`/blog/${post.slug || post.id}`} className="block">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={post.featured_image_url || "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80"} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      {post.categories?.slice(0, 2).map(cat => (
                        <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                      ))}
                      <span className="text-xs text-muted-foreground">{formatDate(post.published_at)}</span>
                    </div>
                    <Link to={`/blog/${post.slug || post.id}`} className="block">
                      <h3 className="text-xl font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                    </Link>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.summary}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{post.author_name || "Editorial Team"}</span>
                      <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {post.view_count}</span>
                    </div>
                    {post.tags?.length > 0 && (
                      <div className="flex items-center gap-1 mt-3 flex-wrap">
                        {post.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">#{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Empty state */}
          {!isLoading && (!articles || articles.length === 0) && (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium mb-2">No articles published yet</h3>
              <p className="text-muted-foreground mb-4">Check back soon for new content</p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blog;
