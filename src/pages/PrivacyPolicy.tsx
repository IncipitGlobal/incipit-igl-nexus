import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  // Table of Contents
  const tableOfContents = [
    { title: "Introduction", id: "introduction" },
    { title: "Information We Collect", id: "information-we-collect" },
    { title: "How We Use Your Information", id: "how-we-use" },
    { title: "Sharing Your Information", id: "sharing-information" },
    { title: "Cookies and Tracking", id: "cookies" },
    { title: "Data Security", id: "data-security" },
    { title: "Your Rights", id: "your-rights" },
    { title: "Children's Privacy", id: "children-privacy" },
    { title: "International Data Transfers", id: "international-transfers" },
    { title: "Changes to This Policy", id: "changes" },
    { title: "Contact Us", id: "contact" },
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
              <h1 className="text-3xl md:text-4xl font-bold mb-6">Privacy Policy</h1>
              <p className="text-gray-600 mb-8">Last updated: May 14, 2025</p>
              
              <div className="prose max-w-none">
                <section id="introduction" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                  <p>
                    Incipit Global ("we", "our", or "us") is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our platform and services.
                  </p>
                  <p>
                    By using our services, you agree to the collection and use of information in accordance with this policy. We will not use or share your information with anyone except as described in this Privacy Policy.
                  </p>
                </section>
                
                <section id="information-we-collect" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
                  <p>
                    We collect several types of information from and about users of our platform, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Personal Information:</strong> This includes information that can identify you as an individual, such as your name, email address, postal address, phone number, and other identifiers.
                    </li>
                    <li>
                      <strong>Account Information:</strong> Information that we collect when you create an account, such as your username, password, profile information, and preferences.
                    </li>
                    <li>
                      <strong>Transaction Information:</strong> Details about IP registrations, licensing agreements, payments, and other transactions you conduct through our platform.
                    </li>
                    <li>
                      <strong>Usage Information:</strong> Information about how you use our platform, including your browsing history, search queries, and interactions with various features.
                    </li>
                    <li>
                      <strong>Device Information:</strong> Information about the devices you use to access our platform, including IP address, device type, operating system, browser type, and other technical information.
                    </li>
                  </ul>
                </section>
                
                <section id="how-we-use" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
                  <p>
                    We use the information we collect for various purposes, including to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide, maintain, and improve our platform and services</li>
                    <li>Process transactions and send related information</li>
                    <li>Send administrative messages, updates, and security alerts</li>
                    <li>Respond to your comments, questions, and requests</li>
                    <li>Personalize your experience and deliver content relevant to your interests</li>
                  </ul>
                </section>
                
                <section id="sharing-information" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Sharing Your Information</h2>
                  <p>
                    We may share your personal information with:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Service providers who perform services on our behalf</li>
                    <li>Business partners with whom we jointly offer products or services</li>
                    <li>Other users when you use social features of our platform</li>
                    <li>Legal authorities when required by law or to protect our rights</li>
                  </ul>
                </section>
                
                <section id="cookies" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
                  <p>
                    We use cookies and similar tracking technologies to track activity on our platform and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.
                  </p>
                  <p>
                    You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our platform.
                  </p>
                </section>
                
                <section id="data-security" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                  <p>
                    We implement appropriate technical and organizational measures to protect the security of your personal information. However, please be aware that no method of transmission over the Internet or method of electronic storage is 100% secure.
                  </p>
                </section>
                
                <section id="your-rights" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
                  <p>
                    Depending on your location, you may have certain rights regarding your personal information, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>The right to access your personal information</li>
                    <li>The right to rectify inaccurate personal information</li>
                    <li>The right to request deletion of your personal information</li>
                    <li>The right to restrict or object to processing</li>
                    <li>The right to data portability</li>
                  </ul>
                </section>
                
                <section id="children-privacy" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
                  <p>
                    Our platform is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us.
                  </p>
                </section>
                
                <section id="international-transfers" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">International Data Transfers</h2>
                  <p>
                    Your information may be transferred to — and maintained on — computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those of your jurisdiction.
                  </p>
                </section>
                
                <section id="changes" className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
                  <p>
                    We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this page.
                  </p>
                </section>
                
                <section id="contact" className="mt-12">
                  <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                  <p>
                    If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
                  </p>
                  <div className="mt-4">
                    <p>Incipit Global</p>
                    <p>Email: privacy@incipitglobal.com</p>
                    <p>Address: 123 Innovation Way, Tech City, CA 94105</p>
                  </div>
                </section>
              </div>
              
              <div className="mt-12 pt-6 border-t">
                <p className="text-gray-600">
                  For more information about our terms of service, please visit our{" "}
                  <Link to="/terms" className="text-igl-purple hover:underline">
                    Terms and Conditions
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

export default PrivacyPolicy;
