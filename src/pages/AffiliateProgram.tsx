
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AffiliateProgram = () => {
  const commissionTiers = [
    {
      tier: "Bronze",
      commission: "5%",
      requirements: "0-10 referrals per month",
      perks: ["Basic promotional materials", "Monthly payouts", "Referral tracking dashboard"]
    },
    {
      tier: "Silver",
      commission: "10%",
      requirements: "11-50 referrals per month",
      perks: ["Custom promotional materials", "Bi-weekly payouts", "Priority support", "Quarterly strategy calls"]
    },
    {
      tier: "Gold",
      commission: "15%",
      requirements: "51-100 referrals per month",
      perks: ["White-labeled materials", "Weekly payouts", "Dedicated account manager", "Co-marketing opportunities", "Exclusive events access"]
    },
    {
      tier: "Platinum",
      commission: "20%",
      requirements: "101+ referrals per month",
      perks: ["Custom commission structure", "Daily payouts", "Strategic partnership status", "Joint venture opportunities", "Product roadmap input"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-igl-purple to-igl-blue text-white py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Incipit Global Affiliate Program</h1>
              <p className="text-xl opacity-90 mb-8">
                Join our growing network of affiliates and earn commissions by referring clients to our IP monetization platform.
              </p>
              <Button className="bg-white text-igl-purple hover:bg-white/90 inline-flex items-center gap-2">
                Apply to Become an Affiliate <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Benefits Section */}
        <div className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">Program Benefits</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="inline-block p-4 bg-igl-purple/10 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-igl-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Competitive Commissions</h3>
                <p className="text-gray-600">
                  Earn up to 20% commission on all referred clients' platform fees and transactions.
                </p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="inline-block p-4 bg-igl-purple/10 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-igl-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Marketing Resources</h3>
                <p className="text-gray-600">
                  Access promotional materials, landing pages, email templates, and social media content.
                </p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="inline-block p-4 bg-igl-purple/10 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-igl-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Dedicated Support</h3>
                <p className="text-gray-600">
                  Receive training, onboarding support, and a dedicated affiliate manager.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Commission Structure */}
        <div className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">Commission Structure</h2>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {commissionTiers.map((tier) => (
                <div key={tier.tier} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <div className="p-6 border-b">
                    <h3 className="font-bold text-xl mb-2">{tier.tier}</h3>
                    <div className="text-3xl font-bold text-igl-purple">{tier.commission}</div>
                    <p className="text-gray-500 text-sm mt-1">{tier.requirements}</p>
                  </div>
                  <div className="p-6">
                    <h4 className="font-semibold mb-3">Perks:</h4>
                    <ul className="space-y-2">
                      {tier.perks.map((perk, index) => (
                        <li key={index} className="flex items-start">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm">{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* How It Works */}
        <div className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
            
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-4 md:left-1/2 transform md:translate-x-[-50%] h-full w-0.5 bg-igl-purple/20"></div>
                
                <div className="relative mb-12">
                  <div className="flex md:flex-row flex-row-reverse items-center">
                    <div className="flex-grow md:pr-12 md:pl-0 pl-12 text-right md:text-left order-1 md:order-none">
                      <h3 className="text-xl font-bold mb-2">1. Apply to the Program</h3>
                      <p className="text-gray-600">
                        Fill out our affiliate application form with your details and how you plan to promote our platform.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold">1</div>
                    </div>
                  </div>
                </div>
                
                <div className="relative mb-12">
                  <div className="flex md:flex-row flex-row-reverse md:flex-row-reverse items-center">
                    <div className="flex-grow md:pl-12 md:pr-0 pl-12 text-right">
                      <h3 className="text-xl font-bold mb-2">2. Get Approved & Onboarded</h3>
                      <p className="text-gray-600">
                        Once approved, you'll receive your unique affiliate link and access to our affiliate dashboard.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold">2</div>
                    </div>
                  </div>
                </div>
                
                <div className="relative mb-12">
                  <div className="flex md:flex-row flex-row-reverse items-center">
                    <div className="flex-grow md:pr-12 md:pl-0 pl-12 text-right md:text-left order-1 md:order-none">
                      <h3 className="text-xl font-bold mb-2">3. Promote Incipit Global</h3>
                      <p className="text-gray-600">
                        Use your affiliate link and marketing materials to promote our platform to your audience.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold">3</div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="flex md:flex-row flex-row-reverse md:flex-row-reverse items-center">
                    <div className="flex-grow md:pl-12 md:pr-0 pl-12 text-right">
                      <h3 className="text-xl font-bold mb-2">4. Earn Commissions</h3>
                      <p className="text-gray-600">
                        Receive commissions for every referred user who signs up and uses our platform.
                      </p>
                    </div>
                    <div className="flex-shrink-0 z-10 relative">
                      <div className="h-9 w-9 bg-igl-purple rounded-full flex items-center justify-center text-white font-bold">4</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="py-16 bg-gradient-to-r from-igl-purple to-igl-blue text-white">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Become an Affiliate?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Join our affiliate network and start earning commissions by promoting the leading IP monetization platform.
            </p>
            <Button className="bg-white text-igl-purple hover:bg-white/90 inline-flex items-center gap-2">
              Apply Now <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AffiliateProgram;
