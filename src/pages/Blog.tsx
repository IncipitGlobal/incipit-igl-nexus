
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock blog data - in a real app, this would come from an API
  const blogPosts = [
    {
      id: 1,
      title: "How to Monetize Your IP Portfolio with IGL Credits",
      excerpt: "Learn how creators are using the IGL ecosystem to generate passive income from their intellectual property.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Sarah Johnson",
      date: "May 10, 2023",
      category: "IP Monetization",
      slug: "monetize-ip-portfolio",
      featured: true
    },
    {
      id: 2,
      title: "The Future of Brand Licensing: AI-Powered Collaborations",
      excerpt: "Discover how artificial intelligence is transforming brand collaborations and licensing agreements.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Michael Chen",
      date: "April 28, 2023",
      category: "Technology",
      slug: "ai-powered-collaborations",
      featured: false
    },
    {
      id: 3,
      title: "BRM Rewards: Building Customer Loyalty Through IP",
      excerpt: "Case studies on how businesses are using Brand Reward Money to create stronger customer relationships.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Elena Petrovich",
      date: "April 15, 2023",
      category: "Brand Marketing",
      slug: "brm-rewards-customer-loyalty",
      featured: false
    },
    {
      id: 4,
      title: "Legal Challenges in Global IP Licensing",
      excerpt: "Navigating the complex legal landscape of international intellectual property rights and licensing agreements.",
      image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Robert Lee",
      date: "April 5, 2023",
      category: "Legal",
      slug: "legal-challenges-ip-licensing",
      featured: false
    },
    {
      id: 5,
      title: "How to Value Your Intellectual Property",
      excerpt: "A comprehensive guide to determining the true value of your IP assets in today's digital marketplace.",
      image: "https://images.unsplash.com/photo-1553484771-371a605b060b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Jessica Williams",
      date: "March 22, 2023",
      category: "Business",
      slug: "valuing-intellectual-property",
      featured: false
    },
    {
      id: 6,
      title: "The API Economy: Integrating IP Licensing Into Your Products",
      excerpt: "Learn how to leverage Incipit Global's API to integrate IP licensing directly into your digital products and services.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      author: "Daniel Kim",
      date: "March 10, 2023",
      category: "Technology",
      slug: "api-economy-ip-licensing",
      featured: false
    },
  ];

  // Get unique categories for filter
  const categories = ["all", ...Array.from(new Set(blogPosts.map(post => post.category)))];

  // Filter posts based on search and category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get featured post if available
  const featuredPost = blogPosts.find(post => post.featured);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Incipit Global Blog</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Insights, guides, and success stories from the world of intellectual property monetization and digital licensing.
            </p>
          </div>
          
          {/* Featured post */}
          {featuredPost && (
            <div className="mb-16">
              <div className="rounded-xl overflow-hidden shadow-lg relative">
                <Link to={`/blog/${featuredPost.slug}`} className="block">
                  <div className="relative">
                    <img 
                      src={featuredPost.image} 
                      alt={featuredPost.title} 
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-80"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                      <div className="flex items-center mb-4">
                        <span className="bg-igl-purple px-3 py-1 rounded-full text-xs font-semibold">Featured</span>
                        <span className="mx-2">•</span>
                        <span className="text-sm">{featuredPost.category}</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
                        {featuredPost.title}
                      </h2>
                      <p className="text-sm md:text-base opacity-90 mb-4 max-w-3xl">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
                        <div>
                          <p className="font-medium">{featuredPost.author}</p>
                          <p className="text-sm opacity-80">{featuredPost.date}</p>
                        </div>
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
              <Select
                value={selectedCategory}
                onValueChange={(value) => setSelectedCategory(value)}
              >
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
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div 
                key={post.id} 
                className="bg-white rounded-xl overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center text-xs text-igl-purple mb-2">
                    <span className="font-semibold">{post.category}</span>
                    <span className="mx-2">•</span>
                    <span>{post.date}</span>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="block">
                    <h3 className="text-xl font-semibold mb-2 line-clamp-2 hover:text-igl-purple transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-300 mr-2"></div>
                    <span className="text-sm font-medium">{post.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Empty state */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium mb-2">No articles found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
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
