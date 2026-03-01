
import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Eye, TrendingUp, Clock, Sparkles, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  const [sortBy, setSortBy] = useState("latest");

  const { data: articles, isLoading } = useContentArticles({
    status: "published",
    search: searchQuery || undefined,
    category: selectedCategory !== "all" ? selectedCategory : undefined,
  });

  const categories = useMemo(() => {
    return ["all", ...Array.from(new Set(
      (articles || []).flatMap(a => a.categories || []).filter(Boolean)
    ))];
  }, [articles]);

  const sortedArticles = useMemo(() => {
    if (!articles) return [];
    const sorted = [...articles];
    switch (sortBy) {
      case "trending": return sorted.sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
      case "oldest": return sorted.sort((a, b) => new Date(a.published_at || a.created_at).getTime() - new Date(b.published_at || b.created_at).getTime());
      default: return sorted; // already sorted by latest
    }
  }, [articles, sortBy]);

  const featuredPost = sortedArticles[0];
  const trendingArticles = useMemo(() => {
    return [...(articles || [])].sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 5);
  }, [articles]);
  const latestArticles = (articles || []).slice(0, 5);
  const otherPosts = sortedArticles.slice(1);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    try { return format(new Date(dateStr), "MMM d, yyyy"); } catch { return dateStr; }
  };

  const isNew = (dateStr: string | null) => {
    if (!dateStr) return false;
    const diff = Date.now() - new Date(dateStr).getTime();
    return diff < 7 * 24 * 60 * 60 * 1000; // 7 days
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">Incipit Global Magazine</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base">
              Insights, guides, and success stories from the world of intellectual property monetization and digital licensing.
            </p>
          </div>
          
          {/* Featured post */}
          {isLoading ? (
            <Skeleton className="w-full h-[380px] rounded-xl mb-12" />
          ) : featuredPost && (
            <div className="mb-12">
              <Link to={`/blog/${featuredPost.slug || featuredPost.id}`} className="block rounded-xl overflow-hidden shadow-lg relative group">
                <div className="relative">
                  <img 
                    src={featuredPost.featured_image_url || "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80"} 
                    alt={featuredPost.title} 
                    className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span className="bg-primary px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground">Featured</span>
                      {featuredPost.categories?.map(cat => (
                        <Badge key={cat} variant="secondary" className="bg-white/20 text-white border-0">{cat}</Badge>
                      ))}
                      {isNew(featuredPost.published_at) && (
                        <Badge className="bg-green-500/80 text-white border-0 gap-1">
                          <Sparkles className="h-3 w-3" /> New
                        </Badge>
                      )}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2 line-clamp-2">{featuredPost.title}</h2>
                    <p className="text-sm md:text-base opacity-90 mb-3 max-w-3xl line-clamp-2">{featuredPost.summary}</p>
                    <div className="flex items-center gap-3 text-sm opacity-80">
                      <span>{formatDate(featuredPost.published_at)}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {featuredPost.view_count}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main content */}
            <div className="lg:col-span-8">
              {/* Filter bar */}
              <div className="mb-8 flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search articles..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-[160px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category === "all" ? "All Categories" : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-[140px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="trending">Most Viewed</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Category pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.filter(c => c !== "all").map(cat => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? "default" : "outline"}
                    size="sm"
                    className="text-xs rounded-full"
                    onClick={() => setSelectedCategory(selectedCategory === cat ? "all" : cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              
              {/* Blog posts */}
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="space-y-3">
                      <Skeleton className="h-48 w-full rounded-xl" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherPosts.map((post) => (
                    <div 
                      key={post.id} 
                      className="bg-card rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md border"
                    >
                      <Link to={`/blog/${post.slug || post.id}`} className="block">
                        <div className="h-44 overflow-hidden relative">
                          <img 
                            src={post.featured_image_url || "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80"} 
                            alt={post.title} 
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            loading="lazy"
                          />
                          {isNew(post.published_at) && (
                            <Badge className="absolute top-3 left-3 bg-green-500 text-white border-0 gap-1 text-xs">
                              <Sparkles className="h-3 w-3" /> New
                            </Badge>
                          )}
                        </div>
                      </Link>
                      <div className="p-5">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          {post.categories?.slice(0, 2).map(cat => (
                            <Badge key={cat} variant="secondary" className="text-xs">{cat}</Badge>
                          ))}
                        </div>
                        <Link to={`/blog/${post.slug || post.id}`} className="block">
                          <h3 className="text-lg font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">{post.title}</h3>
                        </Link>
                        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{post.summary}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{formatDate(post.published_at)}</span>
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
                  <Button variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}>
                    Reset Filters
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Trending */}
              <div className="bg-card border rounded-xl p-5">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4 text-foreground">
                  <TrendingUp className="h-5 w-5 text-primary" /> Trending
                </h3>
                <div className="space-y-4">
                  {isLoading ? (
                    [1,2,3].map(i => <Skeleton key={i} className="h-12 w-full" />)
                  ) : trendingArticles.length > 0 ? trendingArticles.map((a, i) => (
                    <Link key={a.id} to={`/blog/${a.slug || a.id}`} className="flex gap-3 group">
                      <span className="text-2xl font-bold text-muted-foreground/30 leading-none">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">{a.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Eye className="h-3 w-3" /> {a.view_count}
                        </p>
                      </div>
                    </Link>
                  )) : (
                    <p className="text-sm text-muted-foreground">No trending articles yet.</p>
                  )}
                </div>
              </div>

              {/* Latest */}
              <div className="bg-card border rounded-xl p-5">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4 text-foreground">
                  <Clock className="h-5 w-5 text-primary" /> Latest Articles
                </h3>
                <div className="space-y-3">
                  {isLoading ? (
                    [1,2,3].map(i => <Skeleton key={i} className="h-10 w-full" />)
                  ) : latestArticles.length > 0 ? latestArticles.map(a => (
                    <Link key={a.id} to={`/blog/${a.slug || a.id}`} className="flex items-start gap-3 group">
                      {a.featured_image_url && (
                        <img src={a.featured_image_url} alt="" className="w-14 h-14 rounded-lg object-cover flex-shrink-0" loading="lazy" />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">{a.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{formatDate(a.published_at)}</p>
                      </div>
                    </Link>
                  )) : (
                    <p className="text-sm text-muted-foreground">No articles yet.</p>
                  )}
                </div>
              </div>

              {/* Tags Cloud */}
              {!isLoading && articles && articles.length > 0 && (
                <div className="bg-card border rounded-xl p-5">
                  <h3 className="font-bold text-lg flex items-center gap-2 mb-4 text-foreground">
                    <Tag className="h-5 w-5 text-primary" /> Popular Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(new Set((articles || []).flatMap(a => a.tags || []).filter(Boolean))).slice(0, 15).map(tag => (
                      <span key={tag} className="text-xs bg-muted px-3 py-1.5 rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blog;
