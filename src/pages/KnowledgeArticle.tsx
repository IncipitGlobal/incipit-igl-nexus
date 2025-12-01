import React from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, Clock, ArrowUpRightSquare, BookOpen, CheckCircle, XCircle, HelpCircle, Calendar, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import DOMPurify from "dompurify";

const KnowledgeArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  
  // Mock article data based on slug
  // In a real application, this would come from an API
  const article = {
    title: slug === 'introduction-to-agreement-builder' ? 
      'Introduction to the Agreement Builder' : 
      slug?.replace(/-/g, ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase()),
    content: `
      <h2>Overview</h2>
      <p>The Agreement Builder is a powerful tool designed to help you create customized intellectual property agreements quickly and efficiently. This guide will walk you through the basic features and functions of the Agreement Builder.</p>
      
      <h2>Getting Started</h2>
      <p>To access the Agreement Builder, navigate to the Dashboard and click on "Agreement Builder" in the sidebar menu. The tool is designed to guide you through the process step by step, making it easy even for those without legal expertise.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li><strong>Customizable Templates</strong> - Choose from a variety of pre-designed templates for different types of IP agreements.</li>
        <li><strong>Step-by-Step Wizard</strong> - The builder walks you through each section of the agreement, explaining legal concepts in plain language.</li>
        <li><strong>Co-Branding Support</strong> - Easily define partnership terms and revenue sharing for co-branded intellectual properties.</li>
        <li><strong>Token Allocation</strong> - Set up token distribution for IP monetization through our tokenization system.</li>
        <li><strong>Rights Management</strong> - Clearly define usage rights, licensing terms, and governance rules.</li>
      </ul>
      
      <h2>Creating Your First Agreement</h2>
      <p>When you first open the Agreement Builder, you'll be presented with 6 key steps:</p>
      <ol>
        <li><strong>General Information</strong> - Basic details about the IP and primary owners</li>
        <li><strong>Co-Branded Partnership</strong> - Define partners and their contributions</li>
        <li><strong>Token Allocation</strong> - Set up revenue sharing and tokenization structure</li>
        <li><strong>Rights & Governance</strong> - Establish control over licensing and usage</li>
        <li><strong>Reporting & Monitoring</strong> - Configure how revenue and performance will be tracked</li>
        <li><strong>Review & Generate</strong> - Final review and document generation</li>
      </ol>
      
      <h2>Best Practices</h2>
      <p>Here are some tips for getting the most out of the Agreement Builder:</p>
      <ul>
        <li>Prepare all necessary information before starting the process</li>
        <li>Consider consulting with legal counsel for complex agreements</li>
        <li>Use the AI assistant for suggestions on standard terms and clauses</li>
        <li>Save drafts regularly to avoid losing your progress</li>
      </ul>
      
      <h2>Advanced Features</h2>
      <p>The Agreement Builder also includes several advanced features for experienced users:</p>
      <ul>
        <li><strong>Custom Clause Library</strong> - Save frequently used clauses for future agreements</li>
        <li><strong>Document Export</strong> - Export agreements in various formats (PDF, DOCX, HTML)</li>
        <li><strong>Integration with E-Signature</strong> - Seamlessly send agreements for electronic signatures</li>
        <li><strong>Version Control</strong> - Track changes and maintain different versions of your agreements</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>The Agreement Builder is designed to simplify the complex process of creating IP agreements. By following the step-by-step guide and utilizing the available templates, you can create professional agreements that protect your intellectual property rights and establish clear terms for all parties involved.</p>
    `,
    category: "tutorials",
    tags: ["agreements", "contracts", "builder"],
    readTime: 5,
    author: "Legal Team",
    publishDate: "2024-05-15",
    helpfulCount: 42,
    relatedArticles: [
      { id: "kb-3", title: "How to Create a Tokenized IP", slug: "how-to-create-tokenized-ip" },
      { id: "kb-7", title: "Revenue Sharing Models Explained", slug: "revenue-sharing-models-explained" }
    ]
  };

  // Sanitize HTML content to prevent XSS attacks
  const sanitizedContent = DOMPurify.sanitize(article.content, {
    ALLOWED_TAGS: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'br', 'span', 'div'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
    ALLOW_DATA_ATTR: false,
  });

  const handleVote = (helpful: boolean) => {
    toast({
      title: "Thank you for your feedback!",
      description: helpful ? 
        "We're glad you found this article helpful." : 
        "We'll use your feedback to improve our documentation.",
      duration: 3000
    });
  };

  return (
    <div className="container py-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link to="/dashboard/knowledge-base" className="flex items-center">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Knowledge Base
          </Link>
        </Button>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>
        
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <Badge variant="secondary" className="bg-purple-100 text-purple-800">
            {article.category}
          </Badge>
          {article.tags.map(tag => (
            <Badge key={tag} variant="outline" className="bg-gray-50">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex flex-wrap items-center text-sm text-gray-600 gap-x-6 gap-y-2">
          <div className="flex items-center">
            <User className="mr-2 h-4 w-4 text-gray-400" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4 text-gray-400" />
            <span>{article.publishDate}</span>
          </div>
          <div className="flex items-center">
            <Clock className="mr-2 h-4 w-4 text-gray-400" />
            <span>{article.readTime} min read</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden border-0 shadow-md">
            <CardContent className="prose prose-slate max-w-none p-8">
              <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
            </CardContent>
          </Card>
          
          <div className="mt-8 bg-purple-50 rounded-lg p-6 border border-purple-100">
            <h3 className="text-lg font-medium mb-4">Was this article helpful?</h3>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2 bg-white hover:bg-green-50 hover:text-green-700"
                onClick={() => handleVote(true)}
              >
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Yes, it was helpful ({article.helpfulCount})</span>
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2 bg-white hover:bg-red-50 hover:text-red-700"
                onClick={() => handleVote(false)}
              >
                <XCircle className="h-4 w-4 text-red-500" />
                <span>No, I need more information</span>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="space-y-8">
          <Card className="overflow-hidden border-0 shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-4">Related Articles</h3>
              <div className="space-y-3">
                {article.relatedArticles.map((related) => (
                  <Link 
                    key={related.id} 
                    to={`/dashboard/knowledge-base/${related.slug}`}
                    className="flex items-center p-3 rounded-md border bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <BookOpen className="h-4 w-4 mr-3 text-purple-600" />
                    <span className="text-gray-800">{related.title}</span>
                  </Link>
                ))}
              </div>
              
              <Separator className="my-6" />
              
              <h3 className="text-lg font-medium mb-4">Need More Help?</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/dashboard/profile?tab=tickets" className="flex items-center">
                    <HelpCircle className="h-4 w-4 mr-2 text-purple-600" />
                    <span>Open a Support Ticket</span>
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowUpRightSquare className="h-4 w-4 mr-2 text-purple-600" />
                  <span>Join Community Forum</span>
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-100 to-blue-50 border-0 shadow-md">
            <CardContent className="p-6">
              <h3 className="text-lg font-medium mb-3">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/dashboard/agreement-builder" className="text-purple-700 hover:text-purple-900 flex items-center">
                    <ArrowUpRightSquare className="h-4 w-4 mr-2" />
                    Try the Agreement Builder
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard/wallet" className="text-purple-700 hover:text-purple-900 flex items-center">
                    <ArrowUpRightSquare className="h-4 w-4 mr-2" />
                    Manage Wallet & Tokens
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard/knowledge-base" className="text-purple-700 hover:text-purple-900 flex items-center">
                    <ArrowUpRightSquare className="h-4 w-4 mr-2" />
                    Browse All Documentation
                  </Link>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeArticle;
