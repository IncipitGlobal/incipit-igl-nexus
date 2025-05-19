
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Shield, Link2, Signature, DollarSign, ShieldCheck } from "lucide-react";

const Licensing = () => {
  const licensingFeatures = [
    {
      icon: <FileText className="h-8 w-8 text-blue-500" />,
      title: "Tokenized IP",
      description: "Convert your intellectual property into tradable tokens that represent ownership or usage rights"
    },
    {
      icon: <Signature className="h-8 w-8 text-green-500" />,
      title: "Digital Contracts",
      description: "Create legally binding licensing agreements with enforceable terms for all involved parties"
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-purple-500" />,
      title: "Rights Protection",
      description: "Automatic enforcement of usage rights and limitations through our platform APIs"
    },
    {
      icon: <DollarSign className="h-8 w-8 text-amber-500" />,
      title: "Revenue Tracking",
      description: "Monitor earnings, distribute royalties, and manage financial flows from IP assets"
    },
    {
      icon: <Link2 className="h-8 w-8 text-red-500" />,
      title: "API Integration",
      description: "Connect with third-party platforms to automate revenue tracking and royalty distributions"
    },
    {
      icon: <Shield className="h-8 w-8 text-indigo-500" />,
      title: "Compliance",
      description: "Built-in rules to ensure adherence to regulatory requirements and jurisdictional laws"
    }
  ];

  const useTypes = [
    {
      title: "Digital Media",
      examples: "Music, Video, Art, Photography",
      benefits: "Automate licensing, track usage, distribute royalties",
      callToAction: "Create Digital Media License"
    },
    {
      title: "Physical Products",
      examples: "Merchandise, Toys, Clothing",
      benefits: "Manage manufacturing rights, territory restrictions, revenue sharing",
      callToAction: "Create Physical Product License"
    },
    {
      title: "Co-Branded Assets",
      examples: "Collaborative Products, Cross-Promotions",
      benefits: "Define partner roles, manage contribution shares, split revenue",
      callToAction: "Create Co-Branded License"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero section */}
        <section className="bg-gradient-to-b from-purple-50 to-white dark:from-purple-900/20 dark:to-gray-900">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                Tokenized IP Licensing
              </h1>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
                Transform how you manage, monetize, and protect your intellectual property
                with our industry-leading tokenized licensing platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-purple-600 hover:bg-purple-700 text-white" size="lg" asChild>
                  <Link to="/agreement-builder">Create License Agreement</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/licensing-tools">View Licensing Tools</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Features grid */}
        <section className="container mx-auto px-4 md:px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Comprehensive Licensing Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {licensingFeatures.map((feature, index) => (
              <Card key={index} className="border-t-4 hover:shadow-lg transition-shadow" style={{
                borderTopColor: feature.title.includes("Tokenized") ? "#8b5cf6" : 
                  feature.title.includes("Digital") ? "#10b981" : 
                  feature.title.includes("Rights") ? "#8b5cf6" : 
                  feature.title.includes("Revenue") ? "#f59e0b" : 
                  feature.title.includes("API") ? "#ef4444" : "#6366f1"
              }}>
                <CardHeader>
                  <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="mt-2">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Use cases */}
        <section className="bg-gray-50 dark:bg-gray-800/50 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Licensing Use Cases
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {useTypes.map((type, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>{type.title}</CardTitle>
                    <CardDescription>Examples: {type.examples}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300">{type.benefits}</p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full bg-purple-600 hover:bg-purple-700" asChild>
                      <Link to="/agreement-builder">{type.callToAction}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA section */}
        <section className="container mx-auto px-4 md:px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Ready to Tokenize Your IP?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Our comprehensive licensing tools make it easy to create, manage, and monetize
            your intellectual property in the digital age.
          </p>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white" size="lg" asChild>
            <Link to="/licensing-tools">Explore Licensing Tools</Link>
          </Button>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Licensing;
