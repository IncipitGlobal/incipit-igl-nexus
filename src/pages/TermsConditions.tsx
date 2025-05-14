
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const TermsConditions = () => {
  // Table of Contents
  const tableOfContents = [
    { title: "Acceptance of Terms", id: "acceptance" },
    { title: "Services Description", id: "services" },
    { title: "User Accounts", id: "accounts" },
    { title: "Intellectual Property Rights", id: "ip-rights" },
    { title: "User Content", id: "user-content" },
    { title: "Prohibited Activities", id: "prohibited" },
    { title: "Payment Terms", id: "payment" },
    { title: "Termination", id: "termination" },
    { title: "Disclaimers", id: "disclaimers" },
    { title: "Limitation of Liability", id: "liability" },
    { title: "Indemnification", id: "indemnification" },
    { title: "Governing Law", id: "law" },
    { title: "Dispute Resolution", id: "disputes" },
    { title: "Changes to Terms", id: "changes" },
    { title: "Contact Information", id: "contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar / TOC */}
            <aside className="lg:w-1/4">
              <div className="sticky top-24 bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-lg font-bold mb-4">Table of Contents</h2>
                <nav>
                  <ul className="space-y-2">
                    {tableOfContents.map((item) => (
                      <li key={item.id}>
                        <a 
                          href={`#${item.id}`}
                          className="text-gray-600 hover:text-igl-purple transition-colors"
                        >
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>
            
            {/* Main Content */}
            <div className="lg:w-3/4">
              <h1 className="text-3xl md:text-4xl font-bold mb-6">Terms and Conditions</h1>
              <p className="text-gray-600 mb-8">Last updated: May 14, 2025</p>
              
              <div className="prose max-w-none">
                <section id="acceptance" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
                  <p>
                    Welcome to Incipit Global. These Terms and Conditions ("Terms") govern your access to and use of the Incipit Global platform, website, and services (collectively, the "Services").
                  </p>
                  <p>
                    By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use our Services.
                  </p>
                </section>
                
                <section id="services" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Services Description</h2>
                  <p>
                    Incipit Global provides a platform for IP monetization, registration, licensing, and global distribution. Our Services include, but are not limited to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>IP registration and documentation</li>
                    <li>Licensing and royalty management</li>
                    <li>Co-branded product creation tools</li>
                    <li>IGL wallet and cryptocurrency features</li>
                    <li>Developer API and SDK access</li>
                    <li>Fraud detection and compliance services</li>
                  </ul>
                  <p>
                    We reserve the right to modify, suspend, or discontinue any aspect of our Services at any time, with or without notice.
                  </p>
                </section>
                
                {/* Additional sections would go here - abbreviated for brevity */}
                <section id="accounts" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">User Accounts</h2>
                  <p>
                    To access certain features of our Services, you may need to create an account. When creating an account, you must provide accurate and complete information. You are solely responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                  </p>
                </section>
                
                {/* Abbreviated for this example */}
                <p className="text-gray-500 italic">
                  (Additional terms and conditions sections abbreviated for this example)
                </p>
                
                <section id="contact" className="mt-12">
                  <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                  <p>
                    If you have any questions about these Terms, please contact us at:
                  </p>
                  <div className="mt-4">
                    <p>Incipit Global</p>
                    <p>Email: legal@incipitglobal.com</p>
                    <p>Address: 123 Innovation Way, Tech City, CA 94105</p>
                  </div>
                </section>
              </div>
              
              <div className="mt-12 pt-6 border-t">
                <p className="text-gray-600">
                  For more information about how we handle your personal information, please visit our{" "}
                  <Link to="/privacy" className="text-igl-purple hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default TermsConditions;
