
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText, Shield, Users, Calendar, Link2 } from "lucide-react";

const LicensingTools = () => {
  const tools = [
    {
      title: "Tokenized Licensing Agreement Builder",
      description: "Create customized licensing agreements for digital and physical IP assets with tokenization support",
      icon: <FileText className="h-8 w-8 text-purple-500" />,
      link: "/agreement-builder",
    },
    {
      title: "IP Rights Management",
      description: "Manage and monitor the usage rights of your intellectual property",
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      link: "/ip-management",
    },
    {
      title: "Partnership Management",
      description: "Manage co-branding partnerships and revenue sharing agreements",
      icon: <Users className="h-8 w-8 text-green-500" />,
      link: "/partnerships",
    },
    {
      title: "License Calendar",
      description: "Track license durations, renewals, and important milestones",
      icon: <Calendar className="h-8 w-8 text-amber-500" />,
      link: "/license-calendar",
    },
    {
      title: "API Integrations",
      description: "Connect with third-party services for automated revenue tracking and payouts",
      icon: <Link2 className="h-8 w-8 text-red-500" />,
      link: "/api-integrations",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Licensing Tools</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our comprehensive suite of tools designed to simplify the IP licensing process 
              for creators and businesses in the digital and physical worlds.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="p-3 rounded-full bg-muted mb-4">
                    {tool.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{tool.title}</h3>
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  <Button
                    variant={index === 0 ? "default" : "outline"}
                    className={index === 0 ? "bg-purple-600 hover:bg-purple-700" : ""}
                    asChild
                  >
                    <Link to={tool.link}>
                      {index === 0 ? "Build Agreement Now" : "Coming Soon"}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default LicensingTools;
