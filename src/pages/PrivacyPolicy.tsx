
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  const sections = [
    {
      id: "introduction",
      title: "Introduction",
      content: `
        <p>Effective Date: May 14, 2025</p>
        <p>Welcome to Incipit Global ("we," "our," or "us"). We are committed to protecting your privacy and ensuring your personal information is handled responsibly. This Privacy Policy explains how we collect, use, share and protect your information when you use our website, platform, and services (collectively, the "Services").</p>
        <p>By using our Services, you consent to the data practices described in this policy. We recommend that you read this Privacy Policy carefully to understand our practices regarding your information.</p>
      `
    },
    {
      id: "information-collection",
      title: "Information We Collect",
      content: `
        <p>We collect information that you provide directly to us, information we collect automatically when you use our Services, and information we obtain from third parties.</p>
        <h4 class="text-lg font-semibold mt-4 mb-2">Information You Provide</h4>
        <ul class="list-disc pl-6 space-y-2">
          <li>Account information: When you register for an account, we collect your name, email address, password, and other contact information.</li>
          <li>Profile information: Information you add to your profile, such as a photo, title, organization, or other biographical details.</li>
          <li>Content: Information you submit related to intellectual property, licensing terms, or other content you upload to our platform.</li>
          <li>Communications: Information you provide when contacting us or communicating with other users through our platform.</li>
          <li>Payment information: If you make purchases or monetize through our platform, we collect payment details, billing information, and transaction history.</li>
        </ul>
        <h4 class="text-lg font-semibold mt-4 mb-2">Information We Collect Automatically</h4>
        <ul class="list-disc pl-6 space-y-2">
          <li>Usage information: We collect information about how you use our Services, including the features you access and the actions you take.</li>
          <li>Device information: We collect information about the device you use to access our Services, including hardware model, operating system, unique device identifiers, and mobile network information.</li>
          <li>Log data: Our servers automatically record information when you use our Services, including your IP address, browser type, referring/exit pages, and timestamps.</li>
          <li>Cookies and similar technologies: We use cookies and similar technologies to collect information about your browsing behavior and preferences.</li>
        </ul>
      `
    },
    {
      id: "use-of-information",
      title: "How We Use Your Information",
      content: `
        <p>We use the information we collect for various purposes, including:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Providing, maintaining, and improving our Services</li>
          <li>Processing transactions and managing your account</li>
          <li>Communicating with you about our Services, updates, and promotions</li>
          <li>Personalizing your experience and delivering relevant content</li>
          <li>Analyzing usage patterns and optimizing our platform</li>
          <li>Detecting, investigating, and preventing fraudulent transactions and other illegal activities</li>
          <li>Protecting the rights and property of Incipit Global and others</li>
          <li>Complying with legal obligations</li>
        </ul>
      `
    },
    {
      id: "sharing-information",
      title: "How We Share Information",
      content: `
        <p>We may share your information in the following circumstances:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>With other users as part of the normal operation of our platform and services</li>
          <li>With service providers who perform services on our behalf</li>
          <li>With business partners for joint marketing efforts or to offer complementary services</li>
          <li>In connection with a merger, sale, or acquisition of all or part of our company</li>
          <li>When required by law or to protect our rights</li>
          <li>With your consent or at your direction</li>
        </ul>
        <p>We do not sell your personal information to third parties for monetary compensation.</p>
      `
    },
    {
      id: "data-security",
      title: "Data Security",
      content: `
        <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing, accidental loss, destruction, or damage. However, no method of transmission over the Internet or electronic storage is 100% secure, so we cannot guarantee absolute security.</p>
        <p>We regularly review our security practices and update them as necessary to help ensure the integrity and security of our systems.</p>
      `
    },
    {
      id: "data-retention",
      title: "Data Retention",
      content: `
        <p>We retain your information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. The criteria used to determine our retention periods include:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>The length of time we have an ongoing relationship with you</li>
          <li>Whether there is a legal obligation to which we are subject</li>
          <li>Whether retention is advisable in light of our legal position (such as for statutes of limitations, litigation, or regulatory investigations)</li>
        </ul>
      `
    },
    {
      id: "your-rights",
      title: "Your Rights and Choices",
      content: `
        <p>Depending on your location, you may have certain rights regarding your personal information, including:</p>
        <ul class="list-disc pl-6 space-y-2">
          <li>Accessing, correcting, or deleting your personal information</li>
          <li>Withdrawing consent at any time, where we rely on consent to process your information</li>
          <li>Requesting restriction of processing of your personal information</li>
          <li>Requesting transfer of your personal information</li>
          <li>Opting out of certain data sharing with third parties</li>
        </ul>
        <p>To exercise these rights, please contact us using the information provided at the end of this policy.</p>
      `
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      content: `
        <p>Your information may be transferred to, stored, and processed in countries other than the country in which you are resident. These countries may have data protection laws that are different from the laws of your country.</p>
        <p>When we transfer your information to other countries, we will protect that information as described in this Privacy Policy and in accordance with applicable law.</p>
      `
    },
    {
      id: "children",
      title: "Children's Privacy",
      content: `
        <p>Our Services are not directed to children under the age of 16, and we do not knowingly collect personal information from children under 16. If we learn that we have collected personal information from a child under 16, we will promptly delete that information.</p>
      `
    },
    {
      id: "changes",
      title: "Changes to This Policy",
      content: `
        <p>We may update this Privacy Policy from time to time. If we make significant changes, we will notify you by email or by posting a notice on our website prior to the changes becoming effective.</p>
        <p>We encourage you to periodically review this Privacy Policy for the latest information on our privacy practices.</p>
      `
    },
    {
      id: "contact-us",
      title: "Contact Us",
      content: `
        <p>If you have any questions or concerns about this Privacy Policy or our privacy practices, please contact us at:</p>
        <p>privacy@incipitglobal.com</p>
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
                  <h1 className="text-3xl font-bold">Privacy Policy</h1>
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
                    For additional information or to request a copy of our privacy policy in another format, please contact us at <a href="mailto:privacy@incipitglobal.com" className="text-igl-purple">privacy@incipitglobal.com</a>.
                  </p>
                  
                  <div className="mt-6 flex gap-4">
                    <Link to="/terms" className="text-igl-purple hover:underline">
                      Terms & Conditions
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

export default PrivacyPolicy;
