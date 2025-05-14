
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const BlogSection = () => {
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
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Insights</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the latest trends, strategies, and success stories from the world of IP monetization and digital licensing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div 
              key={post.id} 
              className="bg-white rounded-xl overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-xs text-igl-purple mb-2">
                  <span className="font-semibold">{post.category}</span>
                  <span className="mx-2">•</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-300 mr-2"></div>
                    <span className="text-sm font-medium">{post.author}</span>
                  </div>
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="text-igl-purple hover:text-igl-purple-dark flex items-center text-sm font-medium"
                  >
                    Read more
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            className="border-igl-purple text-igl-purple hover:bg-igl-purple/10"
            asChild
          >
            <Link to="/blog">View All Articles</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
