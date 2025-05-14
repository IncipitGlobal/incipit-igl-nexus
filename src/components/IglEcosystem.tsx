
import React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const IglEcosystem = () => {
  const ecosystemFeatures = [
    { title: "Register IP", description: "Secure your intellectual property" },
    { title: "Mint Tokenized Items", description: "Digital & physical assets" },
    { title: "License Content", description: "Flexible licensing options" },
    { title: "Receive Royalties", description: "Automated payments" },
    { title: "Request Partnerships", description: "Connect with collaborators" },
    { title: "Launch Tenders", description: "Global licensing opportunities" },
    { title: "Buy & Sell", description: "IP-based products marketplace" },
    { title: "AI Content Generation", description: "Create within legal boundaries" },
  ];

  return (
    <section className="bg-gradient-to-br from-white to-igl-gray-light section-padding relative overflow-hidden" id="ecosystem">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-igl-purple to-igl-blue"></div>
      <div className="absolute top-20 right-10 w-60 h-60 bg-igl-purple/5 rounded-full"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-igl-blue/5 rounded-full"></div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in">
          <div className="inline-block bg-igl-orange/10 text-igl-orange py-1 px-4 rounded-full text-sm font-medium mb-4">
            IGL Ecosystem Currency Launch
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sign up today and receive 
            <span className="bg-gradient-to-r from-igl-purple to-igl-blue bg-clip-text text-transparent"> 1000 IGL </span> 
            in your free wallet!
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            IGL is the credit-money that powers the Incipit Global ecosystem, enabling seamless transactions
            between creators, brands, and consumers in the intellectual property space.
          </p>
          <Button className="btn-primary text-base">Claim Your 1000 IGL Now</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 opacity-0 animate-fade-in delay-2">
          {ecosystemFeatures.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 hover:translate-y-[-5px]"
            >
              <div className="w-10 h-10 rounded-full bg-igl-purple/10 flex items-center justify-center mb-4">
                <Check className="text-igl-purple w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-igl-purple to-igl-blue rounded-2xl p-8 text-white text-center shadow-xl opacity-0 animate-fade-in delay-3">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to monetize your intellectual property?</h3>
          <p className="mb-6 max-w-2xl mx-auto">
            Join thousands of creators, brands, and businesses already using IGL to power their IP ecosystem.
          </p>
          <Button variant="outline" className="bg-white text-igl-purple hover:bg-white/90">
            Start With 1000 Free IGL
          </Button>
        </div>
      </div>
    </section>
  );
};

export default IglEcosystem;
