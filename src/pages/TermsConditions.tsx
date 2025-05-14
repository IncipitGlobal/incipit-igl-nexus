
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const TermsConditions = () => {
  const sections = [
    {
      id: "introduction",
      title: "Introduction",
      content: `
        <p>Effective Date: May 14, 2025</p>
        <p>Welcome to Incipit Global ("we," "our," or "us"). These Terms and Conditions govern your access to and use of our website, platform, and services (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.</p>
        <p>Please read these Terms carefully. If you do not agree with these Terms, you must not access or use our Services.</p>
      `
    },
    {
      id: "definitions",
      title: "Definitions",
      content: `
        <p>Throughout these Terms, we use certain defined terms:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>"Account" means a registered user account on our platform.</li>
          <li>"Content" means all information, text, graphics, photos, videos, or other materials uploaded, downloaded, or appearing on our Services.</li>
          <li>"IGL Credits" refers to the internal credit-money system used within our platform.</li>
          <li>"Intellectual Property" includes patents, trademarks, copyrights, designs, and other creative works registered or managed within our platform.</li>
          <li>"User," "you," or "your" refers to any person accessing or using our Services.</li>
        </ul>
      `
    },
    {
      id: "account-responsibilities",
      title: "Account Responsibilities",
      content: `
        <p>To use certain features of our Services, you must create an account. When creating an account, you agree to:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Provide accurate and complete information</li>
          <li>Maintain the security of your account credentials</li>
          <li>Accept responsibility for all activities that occur under your account</li>
          <li>Notify us immediately of any unauthorized use of your account</li>
        </ul>
        <p>We reserve the right to suspend or terminate accounts that violate these Terms or engage in fraudulent activity.</p>
      `
    },
    {
      id: "igl-credits",
      title: "IGL Credits System",
      content: `
        <p>Our platform uses IGL Credits as an internal payment and value system. By using our Services, you agree that:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>IGL Credits hold value only within our platform and are not cryptocurrency or financial instruments</li>
          <li>IGL Credits may be earned, spent, or transferred according to our platform rules</li>
          <li>We may modify the value, issuance, or functionality of IGL Credits at any time</li>
          <li>IGL Credits cannot be exchanged for cash unless explicitly permitted by us</li>
          <li>You are responsible for any tax implications related to your use of IGL Credits</li>
        </ul>
      `
    },
    {
      id: "ip-rights",
      title: "Intellectual Property Rights",
      content: `
        <p>Our platform is designed to facilitate the management, licensing, and monetization of intellectual property. With respect to intellectual property:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>You retain ownership of your intellectual property that you register on our platform</li>
          <li>By uploading content to our platform, you grant us a license to store, display, and use your content as necessary to provide our Services</li>
          <li>You warrant that you have all necessary rights to the content you upload and that such content does not infringe on the rights of any third party</li>
          <li>We respect the intellectual property rights of others and expect users to do the same</li>
        </ul>
        <p>Incipit Global's trademarks, logos, service marks, and trade names are our exclusive property. You may not use them without our prior written permission.</p>
      `
    },
    {
      id: "prohibited-conduct",
      title: "Prohibited Conduct",
      content: `
        <p>When using our Services, you must not:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Violate any applicable laws or regulations</li>
          <li>Infringe upon the rights of others, including intellectual property rights</li>
          <li>Upload or transmit viruses, malware, or other harmful code</li>
          <li>Attempt to gain unauthorized access to our systems or user accounts</li>
          <li>Manipulate identifiers to disguise your identity or the origin of content</li>
          <li>Use our Services for fraudulent or deceptive purposes</li>
          <li>Engage in any activity that disrupts or impairs the proper functioning of our Services</li>
        </ul>
      `
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      content: `
        <p>To the maximum extent permitted by law:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>We provide our Services "as is" and "as available" without any warranty of any kind</li>
          <li>We disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement</li>
          <li>We are not liable for any indirect, incidental, special, consequential, or punitive damages</li>
          <li>Our total liability for any claims arising from these Terms or your use of our Services shall not exceed the amount you have paid us in the past six months</li>
        </ul>
      `
    },
    {
      id: "indemnification",
      title: "Indemnification",
      content: `
        <p>You agree to indemnify, defend, and hold harmless Incipit Global and its officers, directors, employees, and agents from and against any claims, disputes, demands, liabilities, damages, losses, costs, and expenses, including reasonable legal fees, arising out of or in any way connected with:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Your access to or use of our Services</li>
          <li>Your content</li>
          <li>Your violation of these Terms</li>
          <li>Your violation of any rights of another person or entity</li>
        </ul>
      `
    },
    {
      id: "term-termination",
      title: "Term and Termination",
      content: `
        <p>These Terms remain in effect while you use our Services. We may suspend or terminate your access to our Services at any time and for any reason without notice. Upon termination:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Your right to access and use our Services will immediately cease</li>
          <li>We may delete or retain your content and account information at our discretion</li>
          <li>All provisions of these Terms which by their nature should survive termination shall survive</li>
        </ul>
      `
    },
    {
      id: "governing-law",
      title: "Governing Law",
      content: `
        <p>These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.</p>
        <p>Any dispute arising from these Terms or your use of our Services shall be subject to the exclusive jurisdiction of the state and federal courts located in San Francisco County, California.</p>
      `
    },
    {
      id: "changes",
      title: "Changes to Terms",
      content: `
        <p>We may update these Terms from time to time. If we make significant changes, we will notify you by email or by posting a notice on our website prior to the changes becoming effective.</p>
        <p>Your continued use of our Services after the effective date of any changes constitutes your acceptance of the revised Terms.</p>
      `
    },
    {
      id: "contact-us",
      title: "Contact Us",
      content: `
        <p>If you have any questions or concerns about these Terms, please contact us at:</p>
        <p>legal@incipitglobal.com</p>
        <p>Incipit Global, Inc.<br>123 Main Street<br>San Francisco, CA 94105<br>United States</p>
      `
    }
  ];

  // Scroll to section when clicking on ToC link
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100; // Header offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar with Table of Contents */}
            <aside className="lg:w-64 lg:flex-shrink-0">
              <div className="sticky top-24 bg-white rounded-lg border p-6 shadow-sm">
                <h2 className="font-bold text-lg mb-4">Contents</h2>
                <nav>
                  <ul className="space-y-3">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <button
                          onClick={() => scrollToSection(section.id)}
                          className="text-left text-gray-700 hover:text-igl-purple transition-colors w-full"
                        >
                          {section.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>
            
            {/* Main content */}
            <div className="lg:flex-grow">
              <div className="bg-white rounded-lg shadow-sm p-8">
                <header className="mb-8">
                  <h1 className="text-3xl font-bold">Terms and Conditions</h1>
                  <div className="mt-4 text-gray-500 text-sm">Last updated: May 14, 2025</div>
                </header>
                
                <div className="prose max-w-none">
                  {sections.map((section) => (
                    <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
                      <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                      <div dangerouslySetInnerHTML={{ __html: section.content }} />
                    </section>
                  ))}
                </div>
                
                <div className="mt-10 pt-6 border-t">
                  <p className="text-gray-600">
                    By using Incipit Global's Services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                  </p>
                  
                  <div className="mt-6 flex gap-4">
                    <Link to="/privacy" className="text-igl-purple hover:underline">
                      Privacy Policy
                    </Link>
                    <Link to="/cookies" className="text-igl-purple hover:underline">
                      Cookie Policy
                    </Link>
                  </div>
                </div>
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
