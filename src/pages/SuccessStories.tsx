
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const SuccessStories = () => {
  const stories = [
    {
      title: "Museum of Modern Art: Digital IP Licensing Revolution",
      client: "MoMA",
      industry: "Art & Museums",
      challenge: "Struggling to monetize their vast digital art collection in the global market",
      solution: "Implemented IGL's tokenization and licensing platform to create limited digital editions",
      results: ["500% increase in digital licensing revenue", "Reached markets in 27 countries", "Created sustainable income stream from archival pieces"],
      image: "https://images.unsplash.com/photo-1594163236711-0ebaa4479a35?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      title: "Automotive Design Studio: Cross-Industry Collaboration",
      client: "VeloceDesign",
      industry: "Automotive & Fashion",
      challenge: "Wanted to expand design IP beyond automotive into fashion and accessories",
      solution: "Used Incipit Global's co-creation marketplace to find fashion partners and negotiate terms",
      results: ["Launched successful fashion line with 3 global brands", "Increased brand recognition by 45%", "Expanded revenue streams by $2.3M"],
      image: "https://images.unsplash.com/photo-1550928431-ee0ec6db30d3?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      title: "Independent Game Developer: IP Protection & Scaling",
      client: "Pixel Dreams Studio",
      industry: "Gaming",
      challenge: "Small indie studio with valuable character IP but limited resources for protection and growth",
      solution: "Registered all game characters through IGL and used tokenized licensing to partner with merchandise companies",
      results: ["Successfully defended IP in 2 legal challenges", "Generated 300% ROI through merchandise licensing", "Secured funding for next game through IP valuation"],
      image: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h1>
            <p className="text-lg text-gray-600">
              Discover how organizations and creators have achieved success with Incipit Global's IP monetization platform.
            </p>
          </div>
          
          {/* Featured Success Story */}
          <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 rounded-2xl overflow-hidden mb-16">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-block bg-igl-purple/20 text-igl-purple px-3 py-1 rounded-full text-sm font-medium mb-4">Featured Story</div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Celebrity Chef's Global Licensing Program</h2>
                <p className="text-gray-700 mb-6">
                  Chef Maria Rossi transformed her culinary IP into a global licensing empire with Incipit Global's platform, generating over $12M in revenue across 15 countries.
                </p>
                <div className="space-y-3 mb-8">
                  <div>
                    <span className="font-semibold">Challenge:</span> Managing licensing deals across multiple territories with inconsistent terms
                  </div>
                  <div>
                    <span className="font-semibold">Solution:</span> Centralized licensing administration through Incipit Global
                  </div>
                  <div>
                    <span className="font-semibold">Results:</span> 217% increase in licensing efficiency, 45% reduction in legal costs
                  </div>
                </div>
                <Button className="bg-igl-purple hover:bg-igl-purple/90 inline-flex">
                  Read Full Case Study
                </Button>
              </div>
              <div className="h-full">
                <AspectRatio ratio={4/5} className="h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1607877742574-041e68ae7d9b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
                    alt="Celebrity Chef Success Story" 
                    className="w-full h-full object-cover"
                  />
                </AspectRatio>
              </div>
            </div>
          </div>
          
          {/* Success Stories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{story.industry}</div>
                  <h3 className="text-xl font-bold mb-3">{story.title}</h3>
                  <p className="text-gray-700 mb-4">Client: {story.client}</p>
                  
                  <div className="mb-4">
                    <div className="font-medium mb-1">Challenge:</div>
                    <p className="text-gray-600 text-sm">{story.challenge}</p>
                  </div>
                  
                  <div className="mb-4">
                    <div className="font-medium mb-1">Solution:</div>
                    <p className="text-gray-600 text-sm">{story.solution}</p>
                  </div>
                  
                  <div>
                    <div className="font-medium mb-1">Results:</div>
                    <ul className="text-gray-600 text-sm space-y-1">
                      {story.results.map((result, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-green-500 mr-2">✓</span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button variant="ghost" className="mt-4 text-igl-purple">
                    Read More
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Create Your Success Story?</h2>
            <p className="max-w-2xl mx-auto mb-6 text-gray-600">
              Join thousands of IP owners who have transformed their intellectual property into sustainable revenue streams.
            </p>
            <Button className="bg-igl-purple hover:bg-igl-purple/90">
              Start Your IP Journey
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SuccessStories;
