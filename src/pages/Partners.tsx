
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const Partners = () => {
  const partnerCategories = {
    technology: [
      { name: "BlockchainTech", logo: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Blockchain infrastructure for secure IP registration and transactions" },
      { name: "CloudServe", logo: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Cloud hosting and scaling solutions for the IGL platform" },
      { name: "DataSec AI", logo: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "AI-powered security and fraud detection systems" },
      { name: "MetaHub", logo: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Virtual world integration for IP showcasing" },
    ],
    legal: [
      { name: "Global IP Law", logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "International IP law expertise and dispute resolution" },
      { name: "Creative Counsel", logo: "https://images.unsplash.com/photo-1586282391129-76a6df230234?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Specialized legal services for creative industries" },
      { name: "IP Protect", logo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Monitoring and enforcement services for IP infringement" },
    ],
    industry: [
      { name: "Fashion Federation", logo: "https://images.unsplash.com/photo-1561388991-71ebb6e1711c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "International fashion industry alliance" },
      { name: "Global Gaming Association", logo: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Representing game developers and publishers worldwide" },
      { name: "Museum Collective", logo: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Network of cultural institutions focused on digital innovation" },
      { name: "Music Rights Alliance", logo: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Advocating for musicians' intellectual property rights" },
    ],
    financial: [
      { name: "IP Capital", logo: "https://images.unsplash.com/photo-1580048915913-4f8f5cb481c4?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Investment fund specializing in IP-based ventures" },
      { name: "Creative Asset Bank", logo: "https://images.unsplash.com/photo-1565373679107-224d47608b4d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Financial services for creative businesses" },
      { name: "TokenPay", logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", description: "Seamless payment processing for IGL transactions" },
    ],
  };

  const partnershipBenefits = [
    {
      title: "Technology Integration",
      description: "Connect your technology services directly with the Incipit Global ecosystem",
      icon: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      title: "Co-Marketing Opportunities",
      description: "Joint promotional campaigns with our marketing team",
      icon: "https://images.unsplash.com/photo-1559311648-c673cd0bb8eb?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      title: "Revenue Sharing",
      description: "Attractive financial incentives for partner-referred business",
      icon: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      title: "Partner Portal Access",
      description: "Exclusive resources, training, and support materials",
      icon: "https://images.unsplash.com/photo-1517130038641-a774d04afb3c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Partners</h1>
            <p className="text-lg text-gray-600">
              Incipit Global collaborates with industry leaders to build a comprehensive ecosystem for IP monetization.
            </p>
          </div>
          
          {/* Partners Showcase */}
          <Tabs defaultValue="technology" className="mb-16">
            <div className="flex justify-center mb-8">
              <TabsList>
                <TabsTrigger value="technology">Technology</TabsTrigger>
                <TabsTrigger value="legal">Legal</TabsTrigger>
                <TabsTrigger value="industry">Industry Associations</TabsTrigger>
                <TabsTrigger value="financial">Financial</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="technology" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partnerCategories.technology.map((partner) => (
                <PartnerCard key={partner.name} partner={partner} />
              ))}
            </TabsContent>
            
            <TabsContent value="legal" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {partnerCategories.legal.map((partner) => (
                <PartnerCard key={partner.name} partner={partner} />
              ))}
            </TabsContent>
            
            <TabsContent value="industry" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {partnerCategories.industry.map((partner) => (
                <PartnerCard key={partner.name} partner={partner} />
              ))}
            </TabsContent>
            
            <TabsContent value="financial" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {partnerCategories.financial.map((partner) => (
                <PartnerCard key={partner.name} partner={partner} />
              ))}
            </TabsContent>
          </Tabs>
          
          {/* Become a Partner */}
          <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 rounded-lg p-8 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-4">Become a Partner</h2>
                <p className="text-gray-700 mb-6">
                  Join our growing network of partners and help shape the future of intellectual property monetization. We offer flexible partnership models designed to create mutual value.
                </p>
                <Button className="bg-igl-purple hover:bg-igl-purple/90">
                  Apply for Partnership
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {partnershipBenefits.map((benefit, index) => (
                  <div key={index} className="bg-white/80 backdrop-blur-sm rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full overflow-hidden mb-3">
                      <img 
                        src={benefit.icon} 
                        alt={benefit.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-medium mb-1">{benefit.title}</h3>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Partner Testimonials */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Partner Testimonials</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <img 
                      src="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
                      alt="Testimonial" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Michael Chen</h3>
                    <p className="text-sm text-gray-600">CTO, BlockchainTech</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "Partnering with Incipit Global has opened up new markets for our blockchain security solutions. Their platform integration was seamless, and our mutual clients are seeing tremendous value."
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <img 
                      src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
                      alt="Testimonial" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Sarah Johnson</h3>
                    <p className="text-sm text-gray-600">Director, Creative Counsel</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "The partnership with Incipit Global has transformed how we approach IP law for creative clients. Their technology makes complex licensing agreements accessible to creators of all sizes."
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <img 
                      src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
                      alt="Testimonial" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Alejandro Ruiz</h3>
                    <p className="text-sm text-gray-600">CEO, Museum Collective</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "Our network of museums has seen a 300% increase in digital revenue since partnering with Incipit Global. Their platform has revolutionized how cultural institutions think about their digital assets."
                </p>
              </div>
            </div>
          </div>
          
          {/* Partner Resources */}
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Partner Resources</h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Access marketing materials, integration documentation, and support resources in our dedicated partner portal.
            </p>
            <div className="flex justify-center">
              <Button variant="outline" className="mr-4">
                Partner Login
              </Button>
              <Button>
                Contact Partner Team
              </Button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

const PartnerCard = ({ partner }) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-40 overflow-hidden">
        <img 
          src={partner.logo} 
          alt={partner.name} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold mb-2">{partner.name}</h3>
        <p className="text-sm text-gray-600">{partner.description}</p>
      </div>
    </div>
  );
};

export default Partners;
