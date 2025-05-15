
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SuccessStories = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Success Stories</h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover how organizations and creators have achieved success with Incipit Global's IP monetization platform.
          </p>
          
          {/* Placeholder for success stories content */}
          <div className="py-8 opacity-50 text-center">
            <p>Success Stories content coming soon...</p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SuccessStories;
