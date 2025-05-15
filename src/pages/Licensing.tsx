
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Licensing = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Licensing</h1>
          <p className="text-lg text-gray-600 mb-8">
            Learn about our intellectual property licensing solutions and how they can benefit your business.
          </p>
          
          {/* Placeholder for licensing content */}
          <div className="py-8 opacity-50 text-center">
            <p>Licensing content coming soon...</p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Licensing;
