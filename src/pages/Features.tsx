
import React, { useState } from "react";
import { ArrowRight, Code, FileText, Globe, Lock, Search, ShieldCheck, User, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import FeatureCardModal, { FeatureModalContent } from "@/components/FeatureCardModal";
import { toast } from "@/components/ui/use-toast";

const Features = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureModalContent | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const featureCategories = {
    all: "All Features",
    legal: "Legal & Licensing",
    developer: "Developer Tools",
    monetization: "Monetization",
    security: "Security & Compliance"
  };

  const features = [
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Licensing & Royalty Engine",
      shortDescription: "Advanced legal engine for smart licensing, contracts, and automated royalty distribution.",
      longDescription: "Our Licensing & Royalty Engine provides an end-to-end solution for managing intellectual property rights across global markets. The system automates complex licensing agreements, contract generation, and royalty calculations to ensure fair and transparent distribution of revenue among all stakeholders.",
      bullets: [
        "AI-powered contract generation with customizable templates",
        "Automated royalty calculations and distribution schedules",
        "Multi-currency support with IGL conversion tracking",
        "Dispute resolution and amendment tracking"
      ],
      category: "legal"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Co-Branded Product Builder",
      shortDescription: "Create, customize, and launch co-branded products with IP owners globally.",
      longDescription: "The Co-Branded Product Builder streamlines collaboration between brands, creators, and manufacturers. Design, prototype, and launch products that leverage multiple intellectual properties while automatically managing rights, royalties, and go-to-market strategies.",
      bullets: [
        "Visual product customization interface",
        "Integrated rights management and approval workflows",
        "Production partner marketplace and integration",
        "Global distribution channel management"
      ],
      category: "monetization"
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Developer API & SDK",
      shortDescription: "RESTful, modular API and SDK for seamless integration with existing systems.",
      longDescription: "Our comprehensive Developer API and SDK enable partners and customers to integrate Incipit Global's IP management capabilities directly into their existing systems. With extensive documentation, sample code, and support, technical teams can quickly implement custom solutions.",
      bullets: [
        "RESTful API with comprehensive endpoint documentation",
        "SDKs for JavaScript, Python, Java, and more",
        "Webhooks for real-time notifications and events",
        "Sandbox environment for testing and development"
      ],
      category: "developer"
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Global Compliance & Fraud Detection",
      shortDescription: "AI-powered detection and prevention of fraud while ensuring global compliance.",
      longDescription: "Our Global Compliance & Fraud Detection system utilizes advanced AI algorithms to monitor and protect intellectual property across digital and physical marketplaces. The system identifies unauthorized usage, counterfeits, and compliance violations while providing actionable intelligence.",
      bullets: [
        "Continuous monitoring across digital marketplaces",
        "Image recognition for counterfeit product detection",
        "Risk scoring and prioritization of violations",
        "Automated takedown notices and enforcement actions"
      ],
      category: "security"
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "Partner & Affiliate Program",
      shortDescription: "Expand your reach through our global network of partners and affiliates.",
      longDescription: "The Partner & Affiliate Program provides a structured framework for collaboration with agencies, platforms, and individual affiliates. Partners gain access to exclusive tools, revenue sharing, and promotional resources to help grow their business while expanding the Incipit Global ecosystem.",
      bullets: [
        "Tiered commission structure with performance bonuses",
        "White-labeled solutions for agencies and enterprises",
        "Co-marketing resources and campaign management",
        "Partner portal with performance analytics and payouts"
      ],
      category: "monetization"
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: "Secure IP Registration",
      shortDescription: "Register and protect your intellectual property with advanced security measures.",
      longDescription: "Our Secure IP Registration system provides a comprehensive solution for documenting, registering, and protecting intellectual property rights. With blockchain verification, digital signatures, and integration with global IP offices, creators can establish clear ownership and protection.",
      bullets: [
        "Digital fingerprinting and timestamp verification",
        "Integration with official IP registration offices",
        "Automated rights bundles for different usage scenarios",
        "Chain of title documentation and verification"
      ],
      category: "security"
    }
  ];

  const filteredFeatures = features.filter(f => activeCategory === "all" || f.category === activeCategory);

  const handleLearnMore = (feature: FeatureModalContent) => {
    setSelectedFeature(feature);
    setModalOpen(true);
  };

  const handleSuggestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestion.trim() === "") {
      toast({ title: "Missing information", description: "Please provide a feature suggestion before submitting.", variant: "destructive" });
      return;
    }
    console.log({ name, email, suggestion });
    toast({ title: "Suggestion received", description: "Thank you for your feature suggestion! Our team will review it." });
    setName(""); setEmail(""); setSuggestion("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-6 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Platform Features</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base">
            Everything you need to register, protect, license, and monetize intellectual property — powered by AI and built for scale.
          </p>
        </section>

        {/* Category Filter */}
        <div className="sticky top-16 z-10 bg-background/95 backdrop-blur border-b py-3">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {Object.entries(featureCategories).map(([key, value]) => (
                <Button
                  key={key}
                  variant={activeCategory === key ? "default" : "outline"}
                  size="sm"
                  className="rounded-full text-sm"
                  onClick={() => setActiveCategory(key)}
                >
                  {value}
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Features Content */}
        <div className="container mx-auto px-4 md:px-6 py-10">
          <div className="grid gap-4 max-w-4xl mx-auto">
            {filteredFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="bg-card border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <Accordion type="single" collapsible>
                  <AccordionItem value={`feature-${index}`} className="border-0">
                    <AccordionTrigger className="px-5 py-4 hover:no-underline">
                      <div className="flex items-center gap-4 text-left">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-base text-foreground">{feature.title}</h3>
                          <p className="text-sm text-muted-foreground mt-0.5">{feature.shortDescription}</p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-5 pb-5">
                      <div className="space-y-4 pl-14">
                        <p className="text-foreground/80 text-sm leading-relaxed">{feature.longDescription}</p>
                        {feature.bullets && feature.bullets.length > 0 && (
                          <ul className="list-disc pl-5 space-y-1.5">
                            {feature.bullets.map((bullet, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground">{bullet}</li>
                            ))}
                          </ul>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="mt-2"
                          onClick={() => handleLearnMore(feature)}
                        >
                          View Details <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            ))}
          </div>
          
          {/* Feature Suggestion Form */}
          <div className="mt-16 max-w-2xl mx-auto p-6 bg-card border rounded-xl">
            <h2 className="text-xl font-bold mb-2 text-foreground">Suggest a Feature</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Have an idea for a feature that would help you better monetize your IP? We'd love to hear it!
            </p>
            
            <form onSubmit={handleSuggestionSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">Name (optional)</label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">Email (optional)</label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your.email@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="suggestion" className="block text-sm font-medium text-foreground mb-1">Feature Suggestion</label>
                <Textarea id="suggestion" value={suggestion} onChange={(e) => setSuggestion(e.target.value)} placeholder="Describe the feature you'd like to see..." rows={4} />
              </div>
              <Button type="submit">
                <Send className="h-4 w-4 mr-2" /> Submit Suggestion
              </Button>
            </form>
          </div>
        </div>
      </main>
      
      <Footer />
      
      <FeatureCardModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        feature={selectedFeature} 
      />
    </div>
  );
};

export default Features;
