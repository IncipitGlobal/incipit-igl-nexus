
import React from "react";
import { Shield, Lock, CheckCircle, Server, Database, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Security = () => {
  const securityFeatures = [
    {
      icon: <Shield className="h-8 w-8 text-igl-purple" />,
      title: "End-to-End Encryption",
      description: "All data is protected with military-grade encryption both in transit and at rest."
    },
    {
      icon: <Lock className="h-8 w-8 text-igl-purple" />,
      title: "Multi-Factor Authentication",
      description: "Enhanced account security with various authentication options."
    },
    {
      icon: <Server className="h-8 w-8 text-igl-purple" />,
      title: "Distributed Storage",
      description: "IP assets are stored across multiple secure locations for redundancy."
    },
    {
      icon: <Database className="h-8 w-8 text-igl-purple" />,
      title: "Blockchain Verification",
      description: "Immutable record-keeping for all IP registrations and transactions."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-igl-purple" />,
      title: "Regular Security Audits",
      description: "Third-party experts regularly review our security measures."
    },
    {
      icon: <Users className="h-8 w-8 text-igl-purple" />,
      title: "Role-Based Access Control",
      description: "Granular permission settings to protect sensitive IP assets."
    }
  ];

  const securityFAQs = [
    {
      question: "How does Incipit Global protect my intellectual property?",
      answer: "We employ multiple layers of security including end-to-end encryption, blockchain verification, and distributed storage systems. Each IP asset is cryptographically secured and access is strictly controlled through our permission system."
    },
    {
      question: "Are my licensing agreements secure?",
      answer: "Yes, all licensing agreements are stored with enterprise-grade encryption and backed by blockchain verification to ensure immutability. Only authorized parties with proper authentication can access these agreements."
    },
    {
      question: "How often do you conduct security audits?",
      answer: "We conduct internal security reviews monthly and engage third-party security firms for comprehensive audits quarterly. Additionally, we perform continuous automated security scanning of our infrastructure."
    },
    {
      question: "What happens if there's a security breach?",
      answer: "While we employ rigorous security measures to prevent breaches, we also maintain a detailed incident response plan. In the event of any security issue, affected users would be notified immediately, and our security team would work to contain and remediate the situation."
    },
    {
      question: "Does Incipit Global comply with international data protection regulations?",
      answer: "Yes, we are compliant with GDPR, CCPA, and other relevant data protection regulations around the world. We regularly update our systems and policies to maintain compliance with evolving regulations."
    }
  ];

  const certifications = [
    {
      name: "ISO 27001",
      description: "Information security management standard",
      logo: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      name: "SOC 2 Type II",
      description: "Service organization control standard",
      logo: "https://images.unsplash.com/photo-1559292410-7a904125ddbd?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      name: "GDPR Compliant",
      description: "European data protection regulation",
      logo: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    },
    {
      name: "HIPAA Compliant",
      description: "Healthcare information protection",
      logo: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Security & Privacy</h1>
            <p className="text-lg text-gray-600">
              Learn how Incipit Global protects your intellectual property with industry-leading security practices.
            </p>
          </div>
          
          {/* Hero Banner */}
          <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Enterprise-Grade Security for Your IP Assets</h2>
                <p className="text-gray-700 mb-6">
                  Your intellectual property deserves the highest level of protection. Our multi-layered security approach ensures your valuable IP assets remain safe while enabling efficient monetization.
                </p>
                <Button className="bg-igl-purple hover:bg-igl-purple/90">
                  Download Security Whitepaper
                </Button>
              </div>
              
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-64 h-64 bg-white rounded-full opacity-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
                  <Shield className="h-56 w-56 text-igl-purple opacity-90 relative z-10" />
                </div>
              </div>
            </div>
            
            {/* Background decorations */}
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-igl-blue opacity-5"></div>
            <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-igl-purple opacity-5"></div>
          </div>
          
          {/* Security Features */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Our Security Infrastructure</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="mr-4">
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Security Approach Tabs */}
          <div className="mb-16">
            <Tabs defaultValue="data">
              <div className="flex justify-center mb-8">
                <TabsList>
                  <TabsTrigger value="data">Data Protection</TabsTrigger>
                  <TabsTrigger value="access">Access Controls</TabsTrigger>
                  <TabsTrigger value="compliance">Compliance</TabsTrigger>
                  <TabsTrigger value="incident">Incident Response</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="data" className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">Data Protection Measures</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-gray-700 mb-4">
                      Your intellectual property and personal data are protected by multiple layers of encryption and security controls:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>AES-256 encryption for all stored data</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>TLS 1.3 for all data in transit</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>Redundant backups in geographically dispersed locations</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>Digital watermarking of IP assets</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>Blockchain verification for all registry entries</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
                      alt="Data Protection" 
                      className="max-h-64 rounded-lg"
                    />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="access" className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">Access Control Systems</h3>
                <p className="text-gray-700">
                  Content about access controls...
                </p>
              </TabsContent>
              
              <TabsContent value="compliance" className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">Regulatory Compliance</h3>
                <p className="text-gray-700">
                  Content about regulatory compliance...
                </p>
              </TabsContent>
              
              <TabsContent value="incident" className="p-6 bg-white rounded-lg shadow">
                <h3 className="text-xl font-bold mb-4">Incident Response Protocol</h3>
                <p className="text-gray-700">
                  Content about incident response...
                </p>
              </TabsContent>
            </Tabs>
          </div>
          
          {/* Certifications */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Certifications & Compliance</h2>
            
            <div className="grid md:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6 text-center">
                  <div className="h-16 flex items-center justify-center mb-4">
                    <img 
                      src={cert.logo} 
                      alt={cert.name} 
                      className="max-h-full"
                    />
                  </div>
                  <h3 className="font-bold mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* FAQs */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8 text-center">Security FAQs</h2>
            
            <div className="bg-white rounded-lg shadow">
              <Accordion type="single" collapsible className="w-full">
                {securityFAQs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="px-6">{faq.question}</AccordionTrigger>
                    <AccordionContent className="px-6 text-gray-700">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
          
          {/* Security Contact */}
          <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Have Security Questions or Concerns?</h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Our dedicated security team is available to address any concerns about your intellectual property protection.
            </p>
            <div className="flex justify-center space-x-4">
              <Button>
                Contact Security Team
              </Button>
              <Button variant="outline">
                Report a Vulnerability
              </Button>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Security;
