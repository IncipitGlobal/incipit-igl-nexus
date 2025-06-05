
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import MultiStepRegistrationForm from "@/components/ip/MultiStepRegistrationForm";
import EnhancedAIAssistanceWidget from "@/components/ip/EnhancedAIAssistanceWidget";
import { IPRegistrationModal } from "@/components/ip/IPRegistrationModal";
import { useUser } from "@/contexts/UserContext";
import { toast } from "@/hooks/use-toast";

const CreateIP = () => {
  const navigate = useNavigate();
  const { user, updateIglBalance } = useUser();
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRegisterClick = () => {
    setShowRegistrationModal(true);
  };

  const handleConfirmRegistration = async () => {
    if (!user || user.iglBalance < 50) return;

    setIsProcessing(true);
    
    // Simulate registration process
    setTimeout(() => {
      const newBalance = user.iglBalance - 50;
      updateIglBalance(newBalance);
      
      toast({
        title: "🎉 IP Registration Successful!",
        description: "Your intellectual property has been registered and secured on the blockchain.",
      });
      
      setIsProcessing(false);
      setShowRegistrationModal(false);
      
      // Navigate to success page or IP assets
      navigate('/dashboard/ip-assets');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate("/dashboard/ip-assets")}
            className="rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Create New IP</h1>
            <p className="text-gray-600 mt-1">Register and protect your intellectual property</p>
          </div>
          <Button 
            onClick={handleRegisterClick}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          >
            Register New IP
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Registration Form - Takes up 3 columns */}
          <div className="lg:col-span-3">
            <MultiStepRegistrationForm />
          </div>

          {/* Enhanced AI Assistant - Takes up 1 column */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <EnhancedAIAssistanceWidget />
            </div>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      <IPRegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        onConfirm={handleConfirmRegistration}
        currentBalance={user?.iglBalance || 0}
        isProcessing={isProcessing}
      />
    </div>
  );
};

export default CreateIP;
