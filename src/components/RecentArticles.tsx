
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
}

interface RecentArticlesProps {
  currentSlug?: string;
  limit?: number;
}

const RecentArticles = ({ currentSlug, limit = 3 }: RecentArticlesProps) => {
  // Mock articles data - in a real app, this would come from an API
  const allArticles = [
    {
      slug: "how-to-monetize-ip-portfolio",
      title: "How to Monetize Your IP Portfolio with IGL Credits",
      excerpt: "Learn effective strategies to generate revenue from your intellectual property assets using Incipit Global's credit system.",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      date: "May 10, 2023",
      readTime: "8 min read"
    },
    {
      slug: "co-branding-opportunities",
      title: "Unlocking Co-Branding Opportunities in the Digital Age",
      excerpt: "Explore how brands can collaborate effectively using Incipit Global's co-branded product builder.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      date: "April 22, 2023",
      readTime: "6 min read"
    },
    {
      slug: "blockchain-for-ip-protection",
      title: "How Blockchain Technology is Revolutionizing IP Protection",
      excerpt: "Discover the benefits of blockchain verification for securing and protecting your intellectual property rights.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      date: "April 15, 2023",
      readTime: "10 min read"
    },
    {
      slug: "licensing-best-practices",
      title: "Best Practices for Global IP Licensing in 2023",
      excerpt: "Stay ahead of the curve with these effective strategies for licensing your intellectual property internationally.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      date: "March 30, 2023",
      readTime: "7 min read"
    }
  ];
  
  // Filter out the current article if needed
  const filteredArticles = currentSlug 
    ? allArticles.filter(article => article.slug !== currentSlug)
    : allArticles;

  // Limit the number of articles shown
  const articles = filteredArticles.slice(0, limit);

  return (
    <div className="mt-12 pt-8 border-t">
      <h3 className="text-2xl font-bold mb-6">Recent Articles</h3>
      
      <div className="grid md:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <Link 
            key={index} 
            to={`/blog/${article.slug}`}
            className="group hover:shadow-lg transition-shadow rounded-lg overflow-hidden bg-white"
          >
            <div className="aspect-video overflow-hidden">
              <img 
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="p-4">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span>{article.date}</span>
                <span className="mx-2">•</span>
                <span>{article.readTime}</span>
              </div>
              
              <h4 className="font-bold mb-2 group-hover:text-igl-purple transition-colors line-clamp-2">
                {article.title}
              </h4>
              
              <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                {article.excerpt}
              </p>
              
              <div className="flex items-center text-igl-purple font-medium text-sm">
                Read More <ArrowRight className="ml-1 h-3 w-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RecentArticles;
