
import React, { useState } from "react";
import { Check, X, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const Pricing = () => {
  const [currency, setCurrency] = useState<"USD" | "EUR" | "CNY">("USD");
  
  const exchangeRates = {
    USD: 1,
    EUR: 0.85,
    CNY: 7.2
  };
  
  const currencySymbols = {
    USD: "$",
    EUR: "€",
    CNY: "¥"
  };
  
  const formatPrice = (usdPrice: number) => {
    const convertedPrice = usdPrice * exchangeRates[currency];
    return `${currencySymbols[currency]}${Math.round(convertedPrice)}`;
  };

  const plans = [
    {
      name: "Starter",
      price: 50,
      description: "Perfect for creators just beginning their IP journey",
      features: [
        "Register up to 5 intellectual properties",
        "Basic licensing templates",
        "Community support",
        "1,000 IGL tokens included",
        "Access to co-creation marketplace"
      ],
      limitations: [
        "No API access",
        "Limited analytics",
        "Standard support only",
      ]
    },
    {
      name: "Professional",
      price: 150,
      description: "For established creators with growing IP portfolios",
      featured: true,
      features: [
        "Register up to 25 intellectual properties",
        "Advanced licensing templates",
        "Priority support",
        "5,000 IGL tokens included",
        "Full co-creation suite",
        "Basic analytics dashboard",
        "Tokenization capabilities"
      ],
      limitations: [
        "Limited API access"
      ]
    },
    {
      name: "Enterprise",
      price: 500,
      description: "Complete IP management for businesses and organizations",
      features: [
        "Unlimited IP registrations",
        "Custom licensing frameworks",
        "Dedicated account manager",
        "15,000 IGL tokens included",
        "Full analytics suite",
        "Custom integration support",
        "API access",
        "Exclusive partnership opportunities"
      ],
      limitations: []
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <section className="container mx-auto px-4 py-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
            <p className="text-lg text-gray-600">
              Choose the plan that's right for your intellectual property needs
            </p>
          </div>
          
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-6 bg-gray-100 p-2 rounded-full">
              <button
                className={`px-4 py-2 rounded-full ${currency === 'USD' ? 'bg-white shadow-sm' : ''}`}
                onClick={() => setCurrency("USD")}
              >
                USD ($)
              </button>
              <button
                className={`px-4 py-2 rounded-full ${currency === 'EUR' ? 'bg-white shadow-sm' : ''}`}
                onClick={() => setCurrency("EUR")}
              >
                EUR (€)
              </button>
              <button
                className={`px-4 py-2 rounded-full ${currency === 'CNY' ? 'bg-white shadow-sm' : ''}`}
                onClick={() => setCurrency("CNY")}
              >
                CNY (¥)
              </button>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {plans.map((plan) => (
              <div 
                key={plan.name} 
                className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl ${
                  plan.featured ? 'ring-2 ring-igl-purple relative scale-105' : ''
                }`}
              >
                {plan.featured && (
                  <div className="bg-igl-purple text-white text-center py-2 font-medium">
                    Most Popular
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-end mb-4">
                    <span className="text-3xl font-bold">{formatPrice(plan.price)}</span>
                    <span className="text-gray-500 ml-2">/month</span>
                  </div>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <Button className={`w-full ${
                    plan.featured ? 'bg-igl-purple hover:bg-igl-purple/90' : ''
                  }`}>
                    Get Started <ChevronRight size={16} />
                  </Button>
                </div>
                
                <div className="p-6 bg-gray-50 border-t">
                  <p className="font-medium mb-4">What's included:</p>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex">
                        <Check className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={18} />
                        <span>{feature}</span>
                      </li>
                    ))}
                    
                    {plan.limitations.map((limitation) => (
                      <li key={limitation} className="flex text-gray-500">
                        <X className="text-gray-400 mr-2 mt-0.5 flex-shrink-0" size={18} />
                        <span>{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 max-w-3xl mx-auto bg-gray-100 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4">Need a custom plan?</h2>
            <p className="mb-6">Contact our team for enterprise solutions tailored to your organization's IP needs.</p>
            <Button variant="outline" onClick={() => window.location.href = "/contact"}>
              Contact Sales
            </Button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Pricing;
