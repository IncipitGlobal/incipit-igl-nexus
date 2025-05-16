
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Brush, 
  CodeSquare, 
  Film, 
  Headphones, 
  BookOpen, 
  Pen, 
  LucideIcon, 
  ArrowRight,
  CheckCircle,
  BarChart,
  Lightbulb,
  Globe,
  Briefcase
} from "lucide-react";
import DocumentationTooltip from "@/components/ui/documentation-tooltip";

interface UseCaseProps {
  title: string;
  description: string;
  icon: React.ElementType;
  challenges: string[];
  solutions: string[];
  benefits: string[];
  industry: string;
}

const useCases: UseCaseProps[] = [
  {
    title: "Music Licensing Automation",
    description: "A major record label streamlined their licensing process by using Incipit Global's platform to manage digital rights and automate royalty distribution.",
    icon: Headphones,
    industry: "Music & Entertainment",
    challenges: [
      "Manual licensing processes taking weeks to complete",
      "Complex royalty calculations and payment distributions",
      "Tracking usage across multiple streaming platforms"
    ],
    solutions: [
      "Automated license generation with customizable templates",
      "Real-time royalty tracking and distribution system",
      "API integration with major streaming platforms"
    ],
    benefits: [
      "Reduced licensing time from weeks to minutes",
      "99.8% accuracy in royalty calculations",
      "35% increase in licensing revenue"
    ]
  },
  {
    title: "Software IP Management",
    description: "A technology company used our platform to protect their code libraries and create a new revenue stream through API licensing.",
    icon: CodeSquare,
    industry: "Technology",
    challenges: [
      "Managing licensing for thousands of software components",
      "Tracking usage and ensuring compliance",
      "Creating flexible pricing models for different customer segments"
    ],
    solutions: [
      "Centralized repository for all software IP assets",
      "Automated compliance monitoring system",
      "Customizable pricing and licensing models"
    ],
    benefits: [
      "Created new $2.4M annual licensing revenue",
      "Reduced licensing overhead by 65%",
      "Expanded customer base by 40% through flexible licensing"
    ]
  },
  {
    title: "Publishing Rights Management",
    description: "A publishing house used Incipit Global to manage their extensive catalog of written works and simplify their international licensing operations.",
    icon: BookOpen,
    industry: "Publishing",
    challenges: [
      "Managing rights across multiple territories",
      "Complex contractual requirements with authors",
      "Tracking translations and derivative works"
    ],
    solutions: [
      "Territory-specific rights management system",
      "Author portal for contract management and royalty tracking",
      "Derivative works tracking and approval workflow"
    ],
    benefits: [
      "Expanded into 12 new international markets",
      "Increased author satisfaction by 45%",
      "Reduced contract processing time by 70%"
    ]
  },
  {
    title: "Art Licensing Marketplace",
    description: "An artist collective created a thriving marketplace for visual art licensing using Incipit Global's platform.",
    icon: Brush,
    industry: "Visual Arts",
    challenges: [
      "Connecting artists with potential licensees",
      "Protecting digital artwork from unauthorized use",
      "Managing diverse licensing terms across different use cases"
    ],
    solutions: [
      "Curated marketplace connecting artists and licensees",
      "Digital watermarking and blockchain registration",
      "Use-case specific licensing templates"
    ],
    benefits: [
      "Created $1.2M in new licensing revenue for artists",
      "Reduced unauthorized usage by 85%",
      "Expanded market reach by 300%"
    ]
  },
  {
    title: "Film & Video Production",
    description: "A production studio streamlined their content licensing using Incipit Global's rights management tools.",
    icon: Film,
    industry: "Film & Media",
    challenges: [
      "Complex multi-party licensing agreements",
      "Managing different rights for different distribution channels",
      "Tracking and enforcing usage restrictions"
    ],
    solutions: [
      "Collaborative licensing workflow system",
      "Channel-specific rights management",
      "Automated usage tracking and reporting"
    ],
    benefits: [
      "50% faster agreement finalization",
      "Expanded distribution into 8 new channels",
      "Increased licensing revenue by 28%"
    ]
  },
  {
    title: "Creative Writing & Literature",
    description: "Authors and publishers use our platform to manage literary rights, translations, and adaptations across media formats.",
    icon: Pen,
    industry: "Literature",
    challenges: [
      "Managing print, digital, and adaptation rights separately",
      "Tracking royalties across multiple formats",
      "Handling international rights and translations"
    ],
    solutions: [
      "Format-specific rights management system",
      "Unified royalty tracking across all formats",
      "Translation and international rights marketplace"
    ],
    benefits: [
      "Increased adaptation revenues by 45%",
      "Expanded into 15 new language markets",
      "Simplified royalty reporting reduced admin time by 60%"
    ]
  }
];

const testimonials = [
  {
    quote: "Incipit Global transformed our licensing workflow. What took weeks now happens in minutes, and our revenue has increased by over 30%.",
    author: "Sarah Johnson",
    position: "VP of Licensing, MusicStream Inc."
  },
  {
    quote: "The platform's ability to track usage and automate royalty payments has eliminated countless hours of manual work and drastically improved accuracy.",
    author: "Michael Chen",
    position: "CFO, Global Publishing House"
  },
  {
    quote: "As an independent creator, Incipit has opened doors to licensing opportunities I never would have found on my own.",
    author: "James Rodriguez",
    position: "Independent Game Developer"
  }
];

const industries = [
  {
    name: "Software & Technology",
    icon: CodeSquare,
    examples: ["API Licensing", "SaaS Solutions", "Mobile Applications"]
  },
  {
    name: "Arts & Entertainment",
    icon: Brush,
    examples: ["Visual Art", "Photography", "Character Licensing"]
  },
  {
    name: "Music & Audio",
    icon: Headphones,
    examples: ["Music Catalogs", "Sound Effects", "Podcast Licensing"]
  },
  {
    name: "Publishing & Literature",
    icon: BookOpen,
    examples: ["Book Rights", "Journalism", "Academic Works"]
  },
  {
    name: "Film & Video",
    icon: Film,
    examples: ["Movie Rights", "Stock Footage", "Broadcast Content"]
  }
];

const StatCard = ({ title, value, description }: { title: string; value: string; description: string }) => (
  <Card>
    <CardHeader className="pb-2">
      <CardTitle className="text-sm text-gray-500 font-normal">{title}</CardTitle>
      <CardDescription className="text-3xl font-bold text-gray-900">{value}</CardDescription>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-gray-600">{description}</p>
    </CardContent>
  </Card>
);

const UseCaseCard = ({ useCase }: { useCase: UseCaseProps }) => {
  const Icon = useCase.icon;
  
  return (
    <Card className="h-full flex flex-col overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="pb-4">
        <div className="flex items-center mb-3">
          <div className="p-2 rounded-md bg-igl-purple/10 mr-3">
            <Icon className="h-6 w-6 text-igl-purple" />
          </div>
          <Badge variant="outline" className="bg-gray-100 text-gray-700">
            {useCase.industry}
          </Badge>
        </div>
        <CardTitle className="text-xl">{useCase.title}</CardTitle>
        <CardDescription className="pt-2">{useCase.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Tabs defaultValue="challenges" className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="challenges">Challenges</TabsTrigger>
            <TabsTrigger value="solutions">Solutions</TabsTrigger>
            <TabsTrigger value="benefits">Benefits</TabsTrigger>
          </TabsList>
          <TabsContent value="challenges" className="mt-0">
            <ul className="space-y-2">
              {useCase.challenges.map((challenge, index) => (
                <li key={index} className="text-sm flex items-start">
                  <span className="text-red-500 mr-2 mt-0.5">•</span>
                  {challenge}
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="solutions" className="mt-0">
            <ul className="space-y-2">
              {useCase.solutions.map((solution, index) => (
                <li key={index} className="text-sm flex items-start">
                  <span className="text-igl-purple mr-2 mt-0.5">•</span>
                  {solution}
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="benefits" className="mt-0">
            <ul className="space-y-2">
              {useCase.benefits.map((benefit, index) => (
                <li key={index} className="text-sm flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  {benefit}
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <Button variant="outline" className="w-full">
          Learn More <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

const IndustryCard = ({ name, icon: Icon, examples }: { name: string; icon: LucideIcon; examples: string[] }) => (
  <Card className="transition-all hover:shadow-md border-l-4 border-igl-purple">
    <CardHeader>
      <div className="flex items-center mb-2">
        <div className="p-2 rounded-md bg-igl-purple/10 mr-3">
          <Icon className="h-5 w-5 text-igl-purple" />
        </div>
        <CardTitle className="text-lg">{name}</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <ul className="space-y-1">
        {examples.map((example, index) => (
          <li key={index} className="text-sm flex items-center">
            <span className="text-igl-purple mr-2">•</span>
            {example}
          </li>
        ))}
      </ul>
    </CardContent>
    <CardFooter className="pt-0">
      <Link to="#" className="text-sm text-igl-purple font-medium flex items-center">
        View Solutions <ArrowRight className="ml-1 h-3 w-3" />
      </Link>
    </CardFooter>
  </Card>
);

const UseCases = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-igl-purple/10 to-white">
          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-6">Transforming Intellectual Property Management</h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                Discover how businesses across industries leverage Incipit Global to protect, manage, and monetize their intellectual property.
              </p>
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                <Button className="bg-gradient-to-r from-igl-purple to-igl-blue">
                  Schedule a Demo
                </Button>
                <Button variant="outline">
                  Browse Solutions
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Stats Section */}
        <section className="py-12 md:py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard 
                title="AVERAGE ROI" 
                value="320%" 
                description="Return on investment for clients using our platform within the first year."
              />
              <StatCard 
                title="REVENUE INCREASE" 
                value="45%" 
                description="Average increase in IP-related revenue for businesses on our platform."
              />
              <StatCard 
                title="TIME SAVED" 
                value="68%" 
                description="Reduction in time spent on licensing administration and compliance."
              />
            </div>
          </div>
        </section>
        
        {/* Featured Use Cases */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Featured Success Stories</h2>
              <p className="text-gray-600">
                See how organizations are transforming their IP management and licensing workflows with Incipit Global.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.slice(0, 3).map((useCase, index) => (
                <UseCaseCard key={index} useCase={useCase} />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button className="bg-igl-purple hover:bg-igl-purple-dark" size="lg">
                View All Case Studies <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
        
        {/* Industries Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto mb-12">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl md:text-3xl font-bold">Industries We Serve</h2>
                <DocumentationTooltip title="Industry Coverage">
                  Our platform is designed to serve a wide range of industries with specialized IP management needs.
                </DocumentationTooltip>
              </div>
              <p className="text-gray-600 mt-4">
                Our platform is tailored to meet the unique intellectual property needs of diverse industries.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry, index) => (
                <IndustryCard 
                  key={index} 
                  name={industry.name} 
                  icon={industry.icon} 
                  examples={industry.examples} 
                />
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonials */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">What Our Clients Say</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-t-4 border-igl-purple">
                  <CardContent className="pt-6">
                    <p className="italic text-gray-600 mb-4">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-gray-500">{testimonial.position}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* More Use Cases Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">More Success Stories</h2>
              <p className="text-gray-600">Explore how other organizations are leveraging our platform.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.slice(3, 6).map((useCase, index) => (
                <UseCaseCard key={index} useCase={useCase} />
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-igl-purple to-igl-blue text-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-4xl font-bold mb-6">Ready to Transform Your IP Management?</h2>
              <p className="text-lg mb-8 text-white/90">
                Join the growing list of organizations that are revolutionizing their approach to intellectual property with Incipit Global.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="bg-white text-igl-purple hover:bg-white/90">
                  Get Started Now
                </Button>
                <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Why Choose Incipit Global</h2>
              <p className="text-gray-600">
                Our comprehensive platform offers unique advantages for intellectual property management.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <Lightbulb className="h-6 w-6 text-igl-purple mb-2" />
                  <CardTitle className="text-lg">Innovative Solutions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">Cutting-edge technology to manage your IP assets with maximum efficiency.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Globe className="h-6 w-6 text-igl-purple mb-2" />
                  <CardTitle className="text-lg">Global Reach</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">Expand your IP licensing opportunities across international markets seamlessly.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <BarChart className="h-6 w-6 text-igl-purple mb-2" />
                  <CardTitle className="text-lg">Data-Driven Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">Make informed decisions with comprehensive analytics and reporting tools.</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <Briefcase className="h-6 w-6 text-igl-purple mb-2" />
                  <CardTitle className="text-lg">Expert Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">Access to industry experts who understand your specific IP challenges.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default UseCases;
