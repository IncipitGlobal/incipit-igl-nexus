
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, Download, Star, Upload } from "lucide-react";

const WalletOverview = () => {
  const walletFeatures = [
    {
      title: "Earn & Spend IGL",
      description: "Track your earnings and expenses in real-time"
    },
    {
      title: "BRM Integration",
      description: "Brand Reward Money system fully compatible"
    },
    {
      title: "Tokenized Storage",
      description: "Securely store all your tokenized items"
    },
    {
      title: "KYC-Free Onboarding",
      description: "Quick registration process to get started"
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-igl-gray-light to-white" id="wallet">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in">
          <div className="inline-block bg-igl-blue/10 text-igl-blue py-1 px-4 rounded-full text-sm font-medium mb-4">
            IGL Wallet
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Your Powerful IP Monetization <span className="gradient-text">Wallet</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Manage your intellectual property assets, transactions, and royalty payments all in one secure place.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3 opacity-0 animate-fade-in delay-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              {/* Wallet Header */}
              <div className="bg-gradient-to-r from-igl-purple to-igl-blue p-6 text-white">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-xl">IGL Wallet Dashboard</h3>
                    <p className="opacity-80 text-sm">Manage your IP assets</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                      <Upload size={16} className="mr-1" /> Send
                    </Button>
                    <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                      <Download size={16} className="mr-1" /> Receive
                    </Button>
                  </div>
                </div>
                
                <div className="mt-6">
                  <div className="text-sm opacity-80">Total Balance</div>
                  <div className="text-3xl font-bold">1,000 IGL</div>
                </div>
              </div>
              
              {/* Wallet Content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">BRM Balance</div>
                    <div className="font-bold text-lg flex items-center">
                      250 BRM <Star className="w-4 h-4 text-igl-orange ml-1" />
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">Tokenized Items</div>
                    <div className="font-bold text-lg">12 Assets</div>
                  </div>
                </div>
                
                <h4 className="font-medium mb-4 text-gray-700">Recent Transactions</h4>
                
                <div className="space-y-3">
                  {[
                    { type: 'License Sale', amount: '+450 IGL', date: '2 days ago' },
                    { type: 'IP Registration', amount: '-50 IGL', date: '1 week ago' },
                    { type: 'Royalty Payment', amount: '+120 IGL', date: '2 weeks ago' },
                  ].map((tx, i) => (
                    <div key={i} className="flex justify-between items-center p-3 border-b border-gray-100 last:border-0">
                      <div>
                        <div className="font-medium">{tx.type}</div>
                        <div className="text-sm text-gray-500">{tx.date}</div>
                      </div>
                      <div className={`font-medium ${tx.amount.startsWith('+') ? 'text-green-600' : ''}`}>
                        {tx.amount}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 opacity-0 animate-fade-in delay-3">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">Comprehensive Wallet Features</h3>
              
              <div className="space-y-6">
                {walletFeatures.map((feature, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-igl-purple flex items-center justify-center text-white">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-igl-purple/10 to-igl-blue/10 p-6 rounded-xl mt-8">
                <h4 className="font-bold mb-3">Ready to start?</h4>
                <p className="text-gray-600 mb-4">Create your wallet and claim 1000 IGL to begin monetizing your intellectual property.</p>
                <Button className="btn-primary w-full flex items-center justify-between">
                  Start With 1000 Free IGL
                  <ChevronRight size={18} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WalletOverview;
