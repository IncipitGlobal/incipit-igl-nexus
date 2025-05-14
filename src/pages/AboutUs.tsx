
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AboutUs = () => {
  const teamMembers = [
    {
      name: "Carlo Trotta",
      position: "Chief Executive Officer",
      photo: "/lovable-uploads/bdf33655-542b-4c9e-99d3-955940444ff2.png",
      bio: "Carlo leads Incipit Global with a vision to revolutionize IP monetization through technology. With over 15 years of experience in digital rights management and fintech, he has spearheaded the development of the IGL ecosystem to create new opportunities for rights holders worldwide."
    },
    {
      name: "Eric Little",
      position: "Chief Technology Officer",
      photo: "/lovable-uploads/c0a011a8-e1e0-49ee-8c39-ee80efa03276.png",
      bio: "Eric oversees the technical architecture of the Incipit Global platform. With a background in distributed systems and blockchain technology, he has designed the secure infrastructure that powers the IGL ecosystem, ensuring scalability, security, and interoperability."
    }
  ];

  const milestones = [
    {
      year: 2019,
      title: "Company Founding",
      description: "Incipit Global was established with a mission to transform IP monetization."
    },
    {
      year: 2020,
      title: "First Patent Filing",
      description: "Filed our first patent for the IGL credit-money system and decentralized IP registry."
    },
    {
      year: 2021,
      title: "Beta Launch",
      description: "Released the beta version of our platform to select partners and early adopters."
    },
    {
      year: 2022,
      title: "Global Expansion",
      description: "Expanded operations to Europe and Asia, establishing key partnerships."
    },
    {
      year: 2023,
      title: "IGL Currency Launch",
      description: "Official launch of the IGL credit system, revolutionizing IP monetization."
    },
    {
      year: 2024,
      title: "Full Platform Release",
      description: "Release of the comprehensive Incipit Global platform with all core features."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6">
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-igl-purple/10 text-igl-purple py-1 px-4 rounded-full text-sm font-medium mb-4">
              Our Story
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Revolutionizing IP <span className="gradient-text">Monetization</span>
            </h1>
            <p className="text-xl text-gray-600">
              Incipit Global is building the future of intellectual property management, licensing, and monetization through innovative technology and a global marketplace.
            </p>
          </div>
          
          {/* Mission Section */}
          <div className="bg-white rounded-xl shadow-md p-8 mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-6">
              At Incipit Global, we're on a mission to democratize intellectual property monetization, making it accessible, transparent, and profitable for creators and rights holders of all sizes. We believe that by creating a unified ecosystem powered by IGL credits, we can unlock the true value of IP assets globally.
            </p>
            <p className="text-lg text-gray-700">
              Our platform combines cutting-edge technology with deep industry expertise to create solutions that address the complex challenges of IP management, licensing, and distribution in the digital age.
            </p>
          </div>
          
          {/* Leadership Team */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-10 text-center">Leadership Team</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:flex-shrink-0">
                      <img 
                        src={member.photo} 
                        alt={member.name}
                        className="h-48 w-full object-cover md:w-48" 
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                      <p className="text-igl-purple font-medium mb-4">{member.position}</p>
                      <p className="text-gray-700">{member.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Timeline / Milestones */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-10 text-center">Our Journey</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-igl-purple/20"></div>
              
              {/* Timeline events */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div 
                    key={index} 
                    className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className="md:w-1/2"></div>
                    
                    {/* Timeline dot */}
                    <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-igl-purple border-4 border-white"></div>
                    
                    <div className="pl-8 md:pl-0 md:w-1/2 md:px-8">
                      <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="inline-block bg-igl-purple/10 text-igl-purple py-1 px-3 rounded-full text-sm font-medium mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                        <p className="text-gray-700">{milestone.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* CTA */}
          <div className="bg-gradient-to-r from-igl-purple to-igl-blue rounded-xl p-8 text-center text-white mb-16">
            <h2 className="text-3xl font-bold mb-4">Join Us on Our Mission</h2>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Become part of the Incipit Global ecosystem and help shape the future of intellectual property monetization.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button asChild variant="secondary" className="bg-white text-igl-purple hover:bg-white/90">
                <Link to="/docs">Explore Our Platform</Link>
              </Button>
              <Button asChild variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/careers">Join Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutUs;
