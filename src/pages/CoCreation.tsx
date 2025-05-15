
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CoCreationSearch from "@/components/co-creation/CoCreationSearch";
import TendersList from "@/components/co-creation/TendersList";
import SubmitOpportunityForm from "@/components/co-creation/SubmitOpportunityForm";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const CoCreation = () => {
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  
  // Get filter values from URL parameters
  const typeFilter = searchParams.get("type") || "";
  const countryFilter = searchParams.get("country") || "";
  const categoryFilter = searchParams.get("category") || "";
  const prizeFilter = searchParams.get("prize") || "";

  const handleSubmitSuccess = () => {
    setShowSubmitForm(false);
    toast({
      title: "Opportunity submitted",
      description: "Your co-creation opportunity has been submitted for review.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero section */}
        <section className="hero-gradient text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="font-bold">Co-Creation Opportunities</h1>
              <p className="text-lg md:text-xl opacity-90">
                Discover collaboration opportunities, tenders, events, and competitions to monetize 
                your intellectual property through co-branding partnerships.
              </p>
              <Button 
                onClick={() => setShowSubmitForm(true)} 
                className="btn-primary"
                size="lg"
              >
                Submit New Opportunity
              </Button>
            </div>
          </div>
        </section>

        {/* Search filters section */}
        <section className="bg-white py-8 border-b">
          <div className="container mx-auto px-4">
            <CoCreationSearch 
              initialType={typeFilter}
              initialCountry={countryFilter}
              initialCategory={categoryFilter}
              initialPrize={prizeFilter}
            />
          </div>
        </section>

        {/* Opportunities listing */}
        <section className="bg-gray-50 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <TendersList 
              typeFilter={typeFilter}
              countryFilter={countryFilter}
              categoryFilter={categoryFilter}
              prizeFilter={prizeFilter}
            />
          </div>
        </section>

        {/* Submit form modal */}
        {showSubmitForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">Submit Co-Creation Opportunity</h2>
                  <Button 
                    variant="ghost" 
                    onClick={() => setShowSubmitForm(false)}
                  >
                    ✕
                  </Button>
                </div>
                <SubmitOpportunityForm 
                  onSuccess={handleSubmitSuccess} 
                  onCancel={() => setShowSubmitForm(false)} 
                />
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default CoCreation;
