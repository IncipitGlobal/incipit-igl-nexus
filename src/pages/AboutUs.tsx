
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const AboutUs = () => {
  const teamMembers = [
    {
      name: "Carlo Trotta",
      title: "CEO & Co-Founder",
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=300&q=80",
      bio: "Carlo brings over 15 years of experience in intellectual property management and licensing. Before founding Incipit Global, he led strategic initiatives at major IP management firms."
    },
    {
      name: "Eric Little",
      title: "CTO & Co-Founder",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
      bio: "Eric is a technology leader with extensive experience in building scalable platforms. His background in blockchain and AI has been instrumental in developing Incipit Global's innovative tech stack."
    },
    {
      name: "Sarah Johnson",
      title: "Chief Legal Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      bio: "Sarah oversees all legal aspects of Incipit Global, including IP registration, licensing frameworks, and global compliance. She previously worked at a leading international IP law firm."
    },
    {
      name: "Michael Chen",
      title: "VP of Product",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      bio: "Michael leads product strategy and development at Incipit Global. With a background in UX design and product management, he focuses on creating intuitive tools for IP monetization."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">About Incipit Global</h1>
              <p className="text-xl text-gray-700 mb-6">
                We're building the future of intellectual property monetization, licensing, and distribution.
              </p>
              <p className="text-gray-600">
                Founded in 2023, Incipit Global is revolutionizing how creators, businesses, and platforms manage and monetize their intellectual property through AI-powered tools and blockchain technology.
              </p>
            </div>
          </div>
        </div>
        
        {/* Mission & Vision */}
        <div className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-gray-700 mb-4">
                  To democratize intellectual property monetization by providing accessible, transparent, and powerful tools for creators and businesses of all sizes.
                </p>
                <p className="text-gray-600">
                  We believe that intellectual property should be easy to register, protect, and monetize regardless of your size or resources. Our platform bridges the gap between complex legal frameworks and creative innovation.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                <p className="text-gray-700 mb-4">
                  A world where intellectual property is seamlessly integrated into the digital economy, enabling transparent collaboration, fair compensation, and innovative business models.
                </p>
                <p className="text-gray-600">
                  We envision an ecosystem where creators and businesses can easily connect, collaborate, and create value through their intellectual assets on a global scale.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Our Story */}
        <div className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Story</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-gray-700 mb-6">
                Incipit Global was born from a simple observation: despite living in a digital age, the processes for managing, licensing, and monetizing intellectual property remained stuck in the past. Creators and businesses were losing billions in potential revenue due to inefficient systems, legal complexity, and lack of transparency.
              </p>
              <p className="text-gray-700 mb-6">
                Co-founders Carlo Trotta and Eric Little combined their expertise in IP management and technology to build a solution that would address these challenges. Starting with a simple licensing tool in 2023, they quickly expanded the platform to include AI-powered contract generation, blockchain verification, and automated royalty distribution.
              </p>
              <p className="text-gray-700">
                Today, Incipit Global serves thousands of creators and businesses around the world, processing millions in licensing transactions and helping unlock the value of intellectual property in the digital economy.
              </p>
            </div>
          </div>
        </div>
        
        {/* Leadership */}
        <div className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Leadership</h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member) => (
                <div key={member.name} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="relative">
                    <AspectRatio ratio={1/1}>
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="object-cover w-full h-full" 
                      />
                    </AspectRatio>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                    <p className="text-igl-purple text-sm mb-3">{member.title}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Timeline */}
        <div className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Journey</h2>
            
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-4 md:left-1/2 transform md:translate-x-[-50%] h-full w-0.5 bg-igl-purple/20"></div>
                
                <div className="relative mb-12">
                  <div className="flex md:flex-row flex-row-reverse items-center">
                    <div className="flex-grow md:pr-12 md:pl-0 pl-12 text-right md:text-left order-1 md:order-none">
                      <h3 className="text-xl font-bold mb-2">2023</h3>
                      <h4 className="text-lg text-igl-purple mb-2">Company Founded</h4>
                      <p className="text-gray-600">
                        Incipit Global is founded by Carlo Trotta and Eric Little with the vision to revolutionize IP monetization.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold"></div>
                    </div>
                  </div>
                </div>
                
                <div className="relative mb-12">
                  <div className="flex md:flex-row flex-row-reverse md:flex-row-reverse items-center">
                    <div className="flex-grow md:pl-12 md:pr-0 pl-12 text-right">
                      <h3 className="text-xl font-bold mb-2">2023</h3>
                      <h4 className="text-lg text-igl-purple mb-2">Seed Funding</h4>
                      <p className="text-gray-600">
                        Secured $5M in seed funding to develop the core platform and initial features.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold"></div>
                    </div>
                  </div>
                </div>
                
                <div className="relative mb-12">
                  <div className="flex md:flex-row flex-row-reverse items-center">
                    <div className="flex-grow md:pr-12 md:pl-0 pl-12 text-right md:text-left order-1 md:order-none">
                      <h3 className="text-xl font-bold mb-2">2024</h3>
                      <h4 className="text-lg text-igl-purple mb-2">Beta Launch</h4>
                      <p className="text-gray-600">
                        Launched the beta version of our platform with core licensing and IP registration features.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold"></div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="flex md:flex-row flex-row-reverse md:flex-row-reverse items-center">
                    <div className="flex-grow md:pl-12 md:pr-0 pl-12 text-right">
                      <h3 className="text-xl font-bold mb-2">2025</h3>
                      <h4 className="text-lg text-igl-purple mb-2">Global Expansion</h4>
                      <p className="text-gray-600">
                        Expanded operations to Europe and Asia, introducing multi-currency support and localized legal frameworks.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutUs;
