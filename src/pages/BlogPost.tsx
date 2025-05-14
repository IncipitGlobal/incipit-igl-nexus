
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { 
  Heart, Share, MessageSquare, ArrowLeft, 
  Facebook, Twitter, Linkedin, Copy, Check 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DocumentationTooltip from "@/components/ui/documentation-tooltip";
import RecentArticles from "@/components/RecentArticles";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(42);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Alex Johnson",
      avatar: "https://i.pravatar.cc/150?img=1",
      content: "This is exactly what I needed to understand about IP monetization. Great insights!",
      date: "2 days ago",
      likes: 5,
    },
    {
      id: 2,
      author: "Samantha Williams",
      avatar: "https://i.pravatar.cc/150?img=2",
      content: "I'm curious about how this would work for small businesses. Do you have any case studies specifically for startups with limited IP?",
      date: "1 day ago",
      likes: 3,
    }
  ]);
  const [copied, setCopied] = useState(false);

  // Mock blog post data - in a real app, this would come from an API
  const post = {
    title: "How to Monetize Your IP Portfolio with IGL Credits",
    date: "May 10, 2023",
    author: "Sarah Johnson",
    authorRole: "IP Strategy Director",
    authorAvatar: "https://i.pravatar.cc/150?img=5",
    category: "IP Monetization",
    readTime: "8 min read",
    heroImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "paragraph",
        text: "In today's digital economy, intellectual property (IP) has become one of the most valuable assets for creators, businesses, and platforms. However, many IP holders struggle to effectively monetize their portfolios, often facing challenges with licensing complexity, royalty tracking, and global distribution."
      },
      {
        type: "paragraph",
        text: "This is where Incipit Global's IGL credit system comes into play. By tokenizing intellectual property rights and creating a unified currency for transactions, the platform is revolutionizing how IP is bought, sold, and licensed across industries."
      },
      {
        type: "heading",
        text: "Understanding IGL Credits"
      },
      {
        type: "paragraph",
        text: "IGL credits function as the backbone of the Incipit Global ecosystem. Unlike cryptocurrencies, IGL is an internal credit-money system designed specifically for IP transactions. When you register on the platform, you receive 1000 IGL credits to start exploring the capabilities."
      },
      {
        type: "paragraph",
        text: "These credits can be used for various actions within the platform, including registering new IP, setting up licensing agreements, creating tokenized versions of physical or digital items, and facilitating royalty payments between stakeholders."
      },
      {
        type: "tip",
        text: "New users receive 1000 IGL credits upon registration, allowing them to immediately begin monetizing their intellectual property without any upfront costs."
      },
      {
        type: "heading",
        text: "Five Ways to Monetize Your IP with IGL"
      },
      {
        type: "paragraph",
        text: "Let's explore the most effective strategies for leveraging the Incipit Global platform to generate revenue from your IP assets:"
      },
      {
        type: "subheading",
        text: "1. Global Licensing Marketplace"
      },
      {
        type: "paragraph",
        text: "The platform's licensing marketplace connects IP holders with potential licensees worldwide. By listing your IP on the marketplace, you can set custom licensing terms, territorial rights, and royalty structures. The IGL system handles all transactions and ensures proper tracking of usage and payments."
      },
      {
        type: "subheading",
        text: "2. Tokenized IP Collections"
      },
      {
        type: "paragraph",
        text: "Transform your intellectual property into tokenized digital assets that can be sold, traded, or used across the ecosystem. This is particularly powerful for creative works, allowing for new revenue models beyond traditional licensing."
      },
      {
        type: "subheading",
        text: "3. Brand Collaboration Engine"
      },
      {
        type: "paragraph",
        text: "Use the platform to discover and initiate co-branding opportunities with complementary brands. The collaboration tools streamline the negotiation process and help establish fair revenue sharing models between all parties."
      },
    ]
  };

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim() === "") return;

    const newComment = {
      id: comments.length + 1,
      author: "Guest User",
      avatar: "https://i.pravatar.cc/150?img=8",
      content: commentText,
      date: "Just now",
      likes: 0,
    };

    setComments([...comments, newComment]);
    setCommentText("");
    toast({
      title: "Comment posted",
      description: "Your comment has been added to the discussion.",
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Link copied",
      description: "Article link has been copied to clipboard.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-gray-500 mb-6">
            <Button 
              variant="ghost" 
              size="sm" 
              className="flex items-center gap-1 p-0 hover:bg-transparent"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to articles
            </Button>
          </div>
          
          {/* Article header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-igl-purple mb-4">
              <span className="font-semibold">{post.category}</span>
              <span className="text-gray-400">•</span>
              <span>{post.readTime}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src={post.authorAvatar} />
                  <AvatarFallback>{post.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{post.author}</p>
                  <p className="text-sm text-gray-500">{post.authorRole}</p>
                </div>
              </div>
              
              <div className="text-sm text-gray-500">
                Published on {post.date}
              </div>
            </div>
          </div>
          
          {/* Hero image */}
          <div className="rounded-xl overflow-hidden mb-8">
            <img
              src={post.heroImage}
              alt={post.title}
              className="w-full object-cover h-[400px]"
            />
          </div>
          
          {/* Article content */}
          <div className="prose prose-lg max-w-none mb-12">
            {post.content.map((section, index) => {
              switch (section.type) {
                case "paragraph":
                  return <p key={index} className="mb-6 text-gray-700">{section.text}</p>;
                case "heading":
                  return <h2 key={index} className="text-2xl font-bold mt-10 mb-4">{section.text}</h2>;
                case "subheading":
                  return <h3 key={index} className="text-xl font-semibold mt-8 mb-3">{section.text}</h3>;
                case "tip":
                  return (
                    <div key={index} className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6 rounded-r">
                      <p className="text-blue-800">{section.text}</p>
                    </div>
                  );
                default:
                  return null;
              }
            })}
          </div>
          
          {/* Engagement bar */}
          <div className="border-t border-b py-4 my-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleLike}
                className="flex items-center gap-1 text-gray-600 hover:text-igl-purple transition-colors"
              >
                <Heart className={`h-5 w-5 ${liked ? 'fill-igl-purple text-igl-purple' : ''}`} />
                <span>{likeCount}</span>
              </button>
              
              <button 
                onClick={() => document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-1 text-gray-600 hover:text-igl-purple transition-colors"
              >
                <MessageSquare className="h-5 w-5" />
                <span>{comments.length}</span>
              </button>
            </div>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Share className="h-4 w-4" />
                  Share
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2">
                <div className="flex gap-2 p-1">
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2">
                    <Facebook className="h-4 w-4 text-blue-600" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2">
                    <Twitter className="h-4 w-4 text-blue-400" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2">
                    <Linkedin className="h-4 w-4 text-blue-700" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="rounded-full h-9 w-9 p-2"
                    onClick={copyToClipboard}
                  >
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          
          {/* Recent Articles */}
          <RecentArticles currentSlug={slug} />
          
          {/* Comments section */}
          <div id="comments" className="mt-12 scroll-mt-24">
            <h3 className="text-2xl font-bold mb-6">Discussion ({comments.length})</h3>
            
            <div className="mb-8">
              <form onSubmit={handleComment} className="space-y-4">
                <Textarea 
                  placeholder="Share your thoughts..." 
                  className="resize-none"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={3}
                />
                <div className="flex justify-between items-center">
                  <DocumentationTooltip title="Community Guidelines">
                    <p>Please keep comments respectful and on-topic. Avoid sharing personal information or promotional content.</p>
                  </DocumentationTooltip>
                  <Button type="submit">Post Comment</Button>
                </div>
              </form>
            </div>
            
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="border-b pb-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={comment.avatar} />
                      <AvatarFallback>{comment.author[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{comment.author}</h4>
                        <span className="text-sm text-gray-500">{comment.date}</span>
                      </div>
                      <p className="mt-1 text-gray-700">{comment.content}</p>
                      <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                        <button className="flex items-center gap-1 hover:text-igl-purple">
                          <Heart className="h-4 w-4" />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="hover:text-igl-purple">Reply</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
