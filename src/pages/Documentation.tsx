
import React, { useState } from "react";
import { Search, Book, Code, HelpCircle, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import DocumentationTooltip from "@/components/ui/documentation-tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Documentation = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Sample documentation categories and articles
  const docSections = [
    {
      id: "getting-started",
      title: "Getting Started",
      icon: <Book className="h-5 w-5" />,
      articles: [
        {
          id: "welcome",
          title: "Welcome to Incipit Global",
          description: "An introduction to the Incipit Global platform",
          slug: "welcome",
        },
        {
          id: "igl-credits",
          title: "Understanding IGL Credits",
          description: "Learn how IGL credits power the ecosystem",
          slug: "igl-credits",
        },
        {
          id: "wallet-setup",
          title: "Setting Up Your IGL Wallet",
          description: "Step-by-step guide to set up and manage your wallet",
          slug: "wallet-setup",
        },
      ],
    },
    {
      id: "ip-licensing",
      title: "IP Registration & Licensing",
      icon: <Book className="h-5 w-5" />,
      articles: [
        {
          id: "ip-registration",
          title: "Registering Your IP Assets",
          description: "How to register and protect your intellectual property",
          slug: "ip-registration",
        },
        {
          id: "create-licensing",
          title: "Creating Licensing Agreements",
          description: "Guide to setting up licensing terms and royalties",
          slug: "create-licensing",
        },
        {
          id: "licensing-templates",
          title: "Licensing Templates",
          description: "Pre-built templates for common licensing scenarios",
          slug: "licensing-templates",
        },
      ],
    },
    {
      id: "api-reference",
      title: "API Reference",
      icon: <Code className="h-5 w-5" />,
      articles: [
        {
          id: "api-overview",
          title: "API Overview",
          description: "Introduction to the Incipit Global API",
          slug: "api-overview",
        },
        {
          id: "authentication",
          title: "Authentication",
          description: "Securing your API requests",
          slug: "authentication",
        },
        {
          id: "wallet-api",
          title: "Wallet API Endpoints",
          description: "Managing IGL credits and transactions",
          slug: "wallet-api",
        },
        {
          id: "licensing-api",
          title: "Licensing API Endpoints",
          description: "Create and manage licenses programmatically",
          slug: "licensing-api",
        },
      ],
    },
    {
      id: "troubleshooting",
      title: "Troubleshooting",
      icon: <HelpCircle className="h-5 w-5" />,
      articles: [
        {
          id: "faq",
          title: "Frequently Asked Questions",
          description: "Common questions and answers",
          slug: "faq",
        },
        {
          id: "known-issues",
          title: "Known Issues & Solutions",
          description: "Current platform limitations and workarounds",
          slug: "known-issues",
        },
      ],
    },
  ];

  // Filter sections and articles based on search query
  const filteredSections = docSections.map(section => {
    const filteredArticles = section.articles.filter(article => 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      article.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    return {
      ...section,
      articles: filteredArticles,
      matches: filteredArticles.length > 0
    };
  }).filter(section => searchQuery === "" || section.matches);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Documentation</h1>
              <p className="text-gray-600">
                Learn how to use the Incipit Global platform and IGL ecosystem
              </p>
            </div>
            
            {/* Search bar */}
            <div className="mb-10 relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-4 w-4" />
              <Input
                placeholder="Search documentation..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            {/* Featured boxes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                <div className="flex items-start mb-3">
                  <div className="bg-blue-100 p-2 rounded mr-3">
                    <Book className="h-5 w-5 text-blue-700" />
                  </div>
                  <h3 className="text-lg font-semibold">User Guides</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Step-by-step instructions for platform features</p>
                <a href="#getting-started" className="text-blue-700 text-sm font-medium flex items-center">
                  Browse guides
                  <ChevronRight className="h-4 w-4 ml-1" />
                </a>
              </div>
              
              <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
                <div className="flex items-start mb-3">
                  <div className="bg-purple-100 p-2 rounded mr-3">
                    <Code className="h-5 w-5 text-purple-700" />
                  </div>
                  <h3 className="text-lg font-semibold">API Reference</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Technical documentation for developers</p>
                <a href="#api-reference" className="text-purple-700 text-sm font-medium flex items-center">
                  View API docs
                  <ChevronRight className="h-4 w-4 ml-1" />
                </a>
              </div>
              
              <div className="bg-green-50 p-6 rounded-lg border border-green-100">
                <div className="flex items-start mb-3">
                  <div className="bg-green-100 p-2 rounded mr-3">
                    <HelpCircle className="h-5 w-5 text-green-700" />
                  </div>
                  <h3 className="text-lg font-semibold">Help Center</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Get support and troubleshooting assistance</p>
                <a href="/help" className="text-green-700 text-sm font-medium flex items-center">
                  Get help
                  <ChevronRight className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>
            
            {/* Documentation sections */}
            {filteredSections.length > 0 ? (
              <div className="space-y-8">
                {filteredSections.map((section) => (
                  <div key={section.id} id={section.id} className="scroll-mt-24">
                    <div className="flex items-center mb-4">
                      <div className="bg-gray-100 p-2 rounded mr-3">
                        {section.icon}
                      </div>
                      <h2 className="text-2xl font-bold">{section.title}</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {section.articles.map((article) => (
                        <a
                          key={article.id}
                          href={`/docs/${section.id}/${article.slug}`}
                          className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <h3 className="text-lg font-medium mb-1">{article.title}</h3>
                          <p className="text-sm text-gray-600">{article.description}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10">
                <h3 className="text-xl font-medium mb-2">No results found</h3>
                <p className="text-gray-500 mb-4">Try a different search term</p>
              </div>
            )}
            
            {/* FAQ Section */}
            <div className="mt-16 border-t pt-10">
              <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    What is IGL and how does it work?
                    <DocumentationTooltip className="ml-2">
                      <p>IGL stands for Incipit Global Ledger and serves as the platform's credit-money system.</p>
                    </DocumentationTooltip>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-700">
                      IGL (Incipit Global Ledger) is the internal credit-money that powers all transactions within the Incipit Global ecosystem. Unlike cryptocurrency, IGL is specifically designed for IP transactions, enabling seamless licensing, rights management, and royalty distributions across the platform.
                    </p>
                    <p className="text-gray-700 mt-2">
                      When you sign up, you receive 1000 IGL credits that can be used to register IP, create licensing agreements, mint tokenized items, and more. IGL credits can be earned through platform activities or purchased directly.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2">
                  <AccordionTrigger>How do I register my intellectual property?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-700">
                      To register your IP on the Incipit Global platform:
                    </p>
                    <ol className="list-decimal list-inside mt-2 text-gray-700 space-y-1">
                      <li>Navigate to the IP Registration section in your dashboard</li>
                      <li>Select the type of IP you want to register (copyright, trademark, patent, etc.)</li>
                      <li>Complete the registration form with details about your IP</li>
                      <li>Upload any supporting documentation</li>
                      <li>Pay the registration fee in IGL credits</li>
                      <li>Receive your IP registration certificate</li>
                    </ol>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3">
                  <AccordionTrigger>What licensing models are supported?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-700">
                      Incipit Global supports a variety of licensing models to suit different IP types and business needs:
                    </p>
                    <ul className="list-disc list-inside mt-2 text-gray-700 space-y-1">
                      <li>Flat fee licensing</li>
                      <li>Percentage-based royalties</li>
                      <li>Per-use licensing</li>
                      <li>Subscription models</li>
                      <li>Tiered licensing structures</li>
                      <li>Geographic or territory-specific licensing</li>
                      <li>Time-limited licensing</li>
                      <li>Exclusive and non-exclusive arrangements</li>
                    </ul>
                    <p className="mt-2 text-gray-700">
                      The platform provides customizable templates for each model to help you get started quickly.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4">
                  <AccordionTrigger>How do I integrate with the Incipit Global API?</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-700">
                      To integrate with our API:
                    </p>
                    <ol className="list-decimal list-inside mt-2 text-gray-700 space-y-1">
                      <li>Request API credentials from your dashboard settings</li>
                      <li>Review the API documentation for endpoint details</li>
                      <li>Use our SDK (available for JavaScript, Python, and PHP) for easier integration</li>
                      <li>Test your integration in our sandbox environment</li>
                      <li>Deploy to production when ready</li>
                    </ol>
                    <p className="mt-2 text-gray-700">
                      Our API allows you to manage IGL transactions, access licensing workflows, and integrate IP verification into your applications.
                    </p>
                    <a href="/docs/api-reference" className="text-igl-purple font-medium mt-2 inline-block">
                      View complete API documentation
                    </a>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Documentation;
