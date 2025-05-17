
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import CoCreationSearch from "@/components/co-creation/CoCreationSearch";
import TendersList from "@/components/co-creation/TendersList";
import SubmitOpportunityForm from "@/components/co-creation/SubmitOpportunityForm";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const CoCreationDashboard = () => {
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Co-Creation Opportunities</h1>
        <Button 
          onClick={() => setShowSubmitForm(true)} 
          className="bg-gradient-to-r from-igl-purple to-igl-blue text-white hover:shadow-md transition-all"
        >
          Submit New Opportunity
        </Button>
      </div>
      
      {/* Search filters section */}
      <div className="bg-white dark:bg-gray-800 rounded-md p-4 shadow-sm">
        <CoCreationSearch 
          initialType={typeFilter}
          initialCountry={countryFilter}
          initialCategory={categoryFilter}
          initialPrize={prizeFilter}
        />
      </div>

      {/* Opportunities listing */}
      <TendersList 
        typeFilter={typeFilter}
        countryFilter={countryFilter}
        categoryFilter={categoryFilter}
        prizeFilter={prizeFilter}
      />

      {/* Submit form modal */}
      {showSubmitForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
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
    </div>
  );
};

export default CoCreationDashboard;
