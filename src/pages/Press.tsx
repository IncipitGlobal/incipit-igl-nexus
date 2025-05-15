
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const Press = () => {
  const pressReleases = [
    {
      title: "Incipit Global Announces New Partnership with International Museum Alliance",
      date: "May 10, 2025",
      category: "Partnership",
      excerpt: "New collaboration set to revolutionize how cultural institutions monetize their intellectual property across digital platforms."
    },
    {
      title: "Incipit Global Secures $25M Series B Funding to Expand Global IP Marketplace",
      date: "April 22, 2025",
      category: "Funding",
      excerpt: "Investment led by Sequoia Capital will fuel international expansion and enhance blockchain-based IP verification systems."
    },
    {
      title: "Incipit Global Platform Reaches Milestone of 10,000 Registered IP Assets",
      date: "March 15, 2025", 
      category: "Achievement",
      excerpt: "Platform celebrates exponential growth with creators from over 60 countries now utilizing the IP monetization ecosystem."
    },
    {
      title: "Incipit Global Launches New AI-Powered IP Valuation Tools",
      date: "February 28, 2025",
      category: "Product Launch",
      excerpt: "Revolutionary machine learning system allows for more accurate intellectual property valuations across creative industries."
    },
  ];

  const mediaAppearances = [
    { 
      source: "Financial Times",
      title: "How Incipit Global is Transforming IP Monetization",
      date: "April 2, 2025",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    { 
      source: "Tech Innovators",
      title: "Blockchain Meets IP: The Incipit Global Revolution",
      date: "March 17, 2025",
      image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    { 
      source: "Creative Business Today",
      title: "Future of Licensing: Interview with Incipit Global CEO",
      date: "February 23, 2025",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Press & Media</h1>
            <p className="text-lg text-gray-600">
              Latest news, press releases, and media coverage about Incipit Global and our mission to revolutionize IP monetization.
            </p>
          </div>
          
          {/* Media Kit Section */}
          <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 rounded-lg p-8 mb-12">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">Media Kit</h2>
                <p className="text-gray-700 mb-4 md:mb-0">
                  Download our comprehensive media kit including logos, product images, executive bios, and fact sheets.
                </p>
              </div>
              <Button className="bg-igl-purple hover:bg-igl-purple/90">
                Download Media Kit
              </Button>
            </div>
          </div>
          
          {/* Press Releases Section */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Press Releases</h2>
            
            <div className="space-y-6">
              {pressReleases.map((release, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="outline" className="bg-gray-50">
                      {release.category}
                    </Badge>
                    <span className="text-sm text-gray-500">{release.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{release.title}</h3>
                  <p className="text-gray-600 mb-4">{release.excerpt}</p>
                  <Button variant="ghost" className="text-igl-purple hover:text-igl-purple/90 p-0">
                    Read Full Release →
                  </Button>
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Button variant="outline">View All Press Releases</Button>
            </div>
          </div>
          
          {/* In The News Section */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">In The News</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {mediaAppearances.map((appearance, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition-shadow group"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={appearance.image} 
                      alt={appearance.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2">{appearance.source} • {appearance.date}</div>
                    <h3 className="text-lg font-semibold group-hover:text-igl-purple transition-colors">
                      {appearance.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
          
          {/* Media Contact Section */}
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold mb-4">Media Contact</h2>
            <Separator className="mb-6" />
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-2">Press Inquiries</h3>
                <p className="text-gray-600 mb-4">
                  For press inquiries, interview requests, and other media opportunities:
                </p>
                <div className="space-y-2 text-gray-800">
                  <p>Email: press@incipitglobal.com</p>
                  <p>Phone: +1 (555) 123-4567</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-lg mb-2">Analyst Relations</h3>
                <p className="text-gray-600 mb-4">
                  For analyst briefings and industry research:
                </p>
                <div className="space-y-2 text-gray-800">
                  <p>Email: analysts@incipitglobal.com</p>
                  <p>Phone: +1 (555) 987-6543</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Press;
