
import React, { useState } from "react";
import { ArrowRight, Code, FileText, Globe, Lock, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import FeatureCardModal, { FeatureModalContent } from "./FeatureCardModal";

const PlatformFeatures = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureModalContent | null>(null);

  const features = [
    {
      icon: <FileText className="h-8 w-8 text-igl-purple" />,
      title: "Licensing & Royalty Engine",
      shortDescription: "Advanced legal engine for smart licensing, contracts, and automated royalty distribution.",
      longDescription: "Our Licensing & Royalty Engine provides an end-to-end solution for managing intellectual property rights across global markets. The system automates complex licensing agreements, contract generation, and royalty calculations to ensure fair and transparent distribution of revenue among all stakeholders.",
      bullets: [
        "AI-powered contract generation with customizable templates",
        "Automated royalty calculations and distribution schedules",
        "Multi-currency support with IGL conversion tracking",
        "Dispute resolution and amendment tracking"
      ],
      demoGif: "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
    },
    {
      icon: <Globe className="h-8 w-8 text-igl-purple" />,
      title: "Co-Branded Product Builder",
      shortDescription: "Create, customize, and launch co-branded products with IP owners globally.",
      longDescription: "The Co-Branded Product Builder streamlines collaboration between brands, creators, and manufacturers. Design, prototype, and launch products that leverage multiple intellectual properties while automatically managing rights, royalties, and go-to-market strategies.",
      bullets: [
        "Visual product customization interface",
        "Integrated rights management and approval workflows",
        "Production partner marketplace and integration",
        "Global distribution channel management"
      ]
    },
    {
      icon: <Code className="h-8 w-8 text-igl-purple" />,
      title: "Developer API & SDK",
      shortDescription: "RESTful, modular API and SDK for seamless integration with existing systems.",
      longDescription: "Our comprehensive Developer API and SDK enable partners and customers to integrate Incipit Global's IP management capabilities directly into their existing systems. With extensive documentation, sample code, and support, technical teams can quickly implement custom solutions.",
      bullets: [
        "RESTful API with comprehensive endpoint documentation",
        "SDKs for JavaScript, Python, Java, and more",
        "Webhooks for real-time notifications and events",
        "Sandbox environment for testing and development"
      ]
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-igl-purple" />,
      title: "Global Compliance & Fraud Detection",
      shortDescription: "AI-powered detection and prevention of fraud while ensuring global compliance.",
      longDescription: "Our Global Compliance & Fraud Detection system utilizes advanced AI algorithms to monitor and protect intellectual property across digital and physical marketplaces. The system identifies unauthorized usage, counterfeits, and compliance violations while providing actionable intelligence.",
      bullets: [
        "Continuous monitoring across digital marketplaces",
        "Image recognition for counterfeit product detection",
        "Risk scoring and prioritization of violations",
        "Automated takedown notices and enforcement actions"
      ]
    },
    {
      icon: <Search className="h-8 w-8 text-igl-purple" />,
      title: "Partner & Affiliate Program",
      shortDescription: "Expand your reach through our global network of partners and affiliates.",
      longDescription: "The Partner & Affiliate Program provides a structured framework for collaboration with agencies, platforms, and individual affiliates. Partners gain access to exclusive tools, revenue sharing, and promotional resources to help grow their business while expanding the Incipit Global ecosystem.",
      bullets: [
        "Tiered commission structure with performance bonuses",
        "White-labeled solutions for agencies and enterprises",
        "Co-marketing resources and campaign management",
        "Partner portal with performance analytics and payouts"
      ]
    },
    {
      icon: <Lock className="h-8 w-8 text-igl-purple" />,
      title: "Secure IP Registration",
      shortDescription: "Register and protect your intellectual property with advanced security measures.",
      longDescription: "Our Secure IP Registration system provides a comprehensive solution for documenting, registering, and protecting intellectual property rights. With blockchain verification, digital signatures, and integration with global IP offices, creators can establish clear ownership and protection.",
      bullets: [
        "Digital fingerprinting and timestamp verification",
        "Integration with official IP registration offices",
        "Automated rights bundles for different usage scenarios",
        "Chain of title documentation and verification"
      ]
    }
  ];

  const handleLearnMore = (feature: FeatureModalContent) => {
    setSelectedFeature(feature);
    setModalOpen(true);
  };

  return (
    <>
      <section className="section-padding bg-gradient-to-br from-white to-igl-gray-light" id="platform">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in">
            <div className="inline-block bg-igl-purple/10 text-igl-purple py-1 px-4 rounded-full text-sm font-medium mb-4">
              Platform Features
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Complete IP Monetization <span className="gradient-text">Ecosystem</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Our comprehensive platform provides all the tools you need to monetize intellectual property at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 opacity-0 animate-fade-in delay-2">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card opacity-0 animate-fade-in"
                style={{ animationDelay: `${(index * 0.1) + 0.3}s` }}
              >
                <div className="mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.shortDescription}</p>
                <button 
                  onClick={() => handleLearnMore(feature)}
                  className="inline-flex items-center text-igl-purple font-medium hover:underline"
                >
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button 
              className="btn-primary inline-flex items-center gap-2"
              asChild
            >
              <Link to="/features">
                Explore All Features <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <FeatureCardModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        feature={selectedFeature} 
      />
    </>
  );
};

export default PlatformFeatures;
