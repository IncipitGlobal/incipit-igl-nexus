
import React, { useEffect, useState } from "react";
import { ArrowRight, Check, Play, Shield, Zap, Globe, Users, TrendingUp, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const StripeStyleHomepage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Secure IP Protection",
      description: "Enterprise-grade security for your intellectual property with blockchain verification."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Register and verify IP assets in minutes, not months."
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Worldwide IP registry with cross-border legal compliance."
    },
    {
      icon: Users,
      title: "Collaboration Tools",
      description: "Built-in co-creation and partnership management platform."
    }
  ];

  const stats = [
    { number: "150M+", label: "IPs protected" },
    { number: "195", label: "Countries" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" }
  ];

  const testimonials = [
    {
      quote: "Incipit Global transformed how we manage our IP portfolio. The platform is intuitive and incredibly powerful.",
      author: "Sarah Chen",
      role: "IP Director, TechCorp"
    },
    {
      quote: "The co-creation tools have enabled us to collaborate with partners seamlessly while protecting our assets.",
      author: "Marcus Rodriguez",
      role: "CEO, Innovation Labs"
    },
    {
      quote: "Best IP management platform we've used. The AI insights are game-changing for our licensing strategy.",
      author: "Dr. Emily Watson",
      role: "Research Director, BioTech Inc"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-md border-b border-gray-200" 
          : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-gray-900">
                Incipit Global
              </Link>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/features" className="text-gray-700 hover:text-gray-900 transition-colors">
                Products
              </Link>
              <Link to="/pricing" className="text-gray-700 hover:text-gray-900 transition-colors">
                Pricing
              </Link>
              <Link to="/docs" className="text-gray-700 hover:text-gray-900 transition-colors">
                Docs
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-gray-900 transition-colors">
                Blog
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link to="/auth" className="text-gray-700 hover:text-gray-900 transition-colors">
                Sign in
              </Link>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Get started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The modern way to
              <span className="text-blue-600"> protect</span> and
              <span className="text-blue-600"> monetize</span> IP
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Incipit Global provides a comprehensive platform for intellectual property management, 
              from registration to licensing, with AI-powered insights and global compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                Start building
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-gray-300">
                <Play className="mr-2 h-5 w-5" />
                Watch demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Built for modern IP management
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to protect, manage, and monetize your intellectual property in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-0 bg-white">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Streamline your IP workflow
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                From initial filing to portfolio management, our platform handles every aspect of your IP lifecycle with precision and security.
              </p>
              <div className="space-y-4">
                {[
                  "AI-powered prior art search",
                  "Automated compliance monitoring",
                  "Real-time collaboration tools",
                  "Blockchain-verified certificates"
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white">
                Learn more
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">IP Portfolio Dashboard</h3>
                  <TrendingUp className="h-5 w-5 text-green-500" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Active Patents</span>
                    <span className="font-semibold text-gray-900">247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Pending Applications</span>
                    <span className="font-semibold text-gray-900">18</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Licensing Revenue</span>
                    <span className="font-semibold text-green-600">$2.4M</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by innovators worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See how leading companies protect and monetize their IP with Incipit Global
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 border-0 bg-white">
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to protect your innovations?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of companies that trust Incipit Global to manage their intellectual property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg">
              Get started today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
              Contact sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Incipit Global</h3>
              <p className="text-gray-400 mb-4">
                The modern platform for intellectual property management and monetization.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <div className="space-y-2 text-gray-400">
                <Link to="/features" className="block hover:text-white transition-colors">IP Registration</Link>
                <Link to="/licensing" className="block hover:text-white transition-colors">Licensing</Link>
                <Link to="/co-creation" className="block hover:text-white transition-colors">Co-Creation</Link>
                <Link to="/global-ip-registry" className="block hover:text-white transition-colors">Global Registry</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <div className="space-y-2 text-gray-400">
                <Link to="/docs" className="block hover:text-white transition-colors">Documentation</Link>
                <Link to="/blog" className="block hover:text-white transition-colors">Blog</Link>
                <Link to="/help" className="block hover:text-white transition-colors">Help Center</Link>
                <Link to="/api-reference" className="block hover:text-white transition-colors">API Reference</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-gray-400">
                <Link to="/about" className="block hover:text-white transition-colors">About Us</Link>
                <Link to="/contact" className="block hover:text-white transition-colors">Contact</Link>
                <Link to="/privacy" className="block hover:text-white transition-colors">Privacy</Link>
                <Link to="/terms" className="block hover:text-white transition-colors">Terms</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Incipit Global. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StripeStyleHomepage;
