
import React, { useState } from "react";
import { Search, MessageSquare, FileText, Phone, Mail, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Common help categories
  const helpCategories = [
    {
      id: "account",
      title: "Account & Billing",
      icon: <FileText className="h-6 w-6 text-blue-600" />,
      articles: [
        { id: "create-account", title: "How to create an account", url: "/help/create-account" },
        { id: "verify-account", title: "Account verification process", url: "/help/verify-account" },
        { id: "billing-options", title: "Available billing options", url: "/help/billing-options" },
        { id: "update-payment", title: "Update payment information", url: "/help/update-payment" },
      ]
    },
    {
      id: "wallet",
      title: "IGL Wallet",
      icon: <FileText className="h-6 w-6 text-purple-600" />,
      articles: [
        { id: "setup-wallet", title: "Setting up your IGL wallet", url: "/help/setup-wallet" },
        { id: "add-igl", title: "How to add IGL credits", url: "/help/add-igl" },
        { id: "transfer-igl", title: "Transferring IGL between accounts", url: "/help/transfer-igl" },
        { id: "wallet-security", title: "Wallet security best practices", url: "/help/wallet-security" },
      ]
    },
    {
      id: "licensing",
      title: "Licensing & IP",
      icon: <FileText className="h-6 w-6 text-green-600" />,
      articles: [
        { id: "create-license", title: "Creating a new license", url: "/help/create-license" },
        { id: "ip-registration", title: "IP registration process", url: "/help/ip-registration" },
        { id: "royalty-setup", title: "Setting up royalty payments", url: "/help/royalty-setup" },
        { id: "license-templates", title: "Using license templates", url: "/help/license-templates" },
      ]
    },
    {
      id: "developer",
      title: "Developer Resources",
      icon: <FileText className="h-6 w-6 text-amber-600" />,
      articles: [
        { id: "api-access", title: "Getting API access", url: "/help/api-access" },
        { id: "sdk-installation", title: "SDK installation guides", url: "/help/sdk-installation" },
        { id: "webhooks", title: "Setting up webhooks", url: "/help/webhooks" },
        { id: "api-troubleshooting", title: "API troubleshooting", url: "/help/api-troubleshooting" },
      ]
    },
  ];

  // Filter categories based on search
  const filteredCategories = helpCategories.map(category => {
    const filteredArticles = category.articles.filter(
      article => article.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    return {
      ...category,
      articles: filteredArticles,
      matches: filteredArticles.length > 0
    };
  }).filter(category => searchQuery === "" || category.matches);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the support request
    alert(`Support request submitted with email: ${email}`);
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Help Center</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get help with the Incipit Global platform, IGL wallet, licensing, and developer resources.
            </p>
          </div>
          
          {/* Search bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-5 w-5" />
              <Input
                placeholder="Search for help articles..."
                className="pl-10 py-6 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          {/* Quick help boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card>
              <CardHeader className="pb-3">
                <div className="bg-blue-100 w-12 h-12 flex items-center justify-center rounded-full mb-3">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Live Chat Support</CardTitle>
                <CardDescription>Chat with our support team in real-time</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-gray-500">
                Available Monday-Friday, 9am-5pm EST
              </CardContent>
              <CardFooter>
                <Button className="w-full">Start Chat</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <div className="bg-purple-100 w-12 h-12 flex items-center justify-center rounded-full mb-3">
                  <Phone className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Phone Support</CardTitle>
                <CardDescription>Speak directly with a customer service agent</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-gray-500">
                Call us at +1 (800) 123-4567
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Call Now</Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader className="pb-3">
                <div className="bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-3">
                  <Mail className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Email Support</CardTitle>
                <CardDescription>Send us a detailed message about your issue</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-gray-500">
                We typically respond within 24 hours
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Email Us</Button>
              </CardFooter>
            </Card>
          </div>
          
          {/* Help content tabs */}
          <Tabs defaultValue="articles" className="w-full max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
              <TabsTrigger value="articles">Help Articles</TabsTrigger>
              <TabsTrigger value="contact">Contact Support</TabsTrigger>
            </TabsList>
            
            <TabsContent value="articles" className="mt-0">
              {filteredCategories.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredCategories.map((category) => (
                    <Card key={category.id}>
                      <CardHeader>
                        <div className="flex items-center mb-2">
                          {category.icon}
                          <CardTitle className="ml-2">{category.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {category.articles.map((article) => (
                            <li key={article.id}>
                              <a 
                                href={article.url} 
                                className="flex items-center text-gray-700 hover:text-igl-purple"
                              >
                                <ArrowRight className="h-4 w-4 mr-2 text-gray-400" />
                                {article.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter>
                        <a 
                          href={`/help/category/${category.id}`} 
                          className="text-sm text-igl-purple hover:underline"
                        >
                          View all {category.title} articles
                        </a>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <h3 className="text-xl font-medium mb-2">No results found</h3>
                  <p className="text-gray-500 mb-4">Try a different search term or contact our support team</p>
                  <Button onClick={() => setSearchQuery("")}>Clear search</Button>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="contact">
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>Contact Support</CardTitle>
                  <CardDescription>
                    Fill out the form below and our support team will get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <Input 
                        id="email"
                        type="email" 
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                        Subject
                      </label>
                      <Input id="subject" placeholder="What's your question about?" required />
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                        Message
                      </label>
                      <div className="mt-1">
                        <textarea
                          id="message"
                          rows={4}
                          className="w-full min-h-[120px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Please describe your issue in detail"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button type="submit">Submit Request</Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HelpCenter;
