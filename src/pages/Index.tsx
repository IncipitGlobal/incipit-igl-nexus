
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import CoCreationTicker from "@/components/CoCreationTicker";
import HeroSection from "@/components/HeroSection";
import IglEcosystem from "@/components/IglEcosystem";
import WhatIsIgl from "@/components/WhatIsIgl";
import WalletOverview from "@/components/WalletOverview";
import PlatformFeatures from "@/components/PlatformFeatures";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Initialize animation observers
    const fadeElements = document.querySelectorAll('.opacity-0.animate-fade-in');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Keep the original delay if it exists
          entry.target.classList.add('opacity-100');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(element => {
      observer.observe(element);
    });
    
    return () => {
      fadeElements.forEach(element => {
        observer.unobserve(element);
      });
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <CoCreationTicker />
      
      <main className="flex-grow">
        <HeroSection />
        <IglEcosystem />
        <WhatIsIgl />
        <WalletOverview />
        <PlatformFeatures />
        <BlogSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
