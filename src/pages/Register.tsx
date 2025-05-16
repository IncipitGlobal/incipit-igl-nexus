
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useUser } from "@/contexts/UserContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    
    if (!acceptTerms) {
      setError("You must accept the terms and conditions.");
      return;
    }
    
    setIsLoading(true);
    
    try {
      // In a real app, this would be an API call to register
      // Mocking a successful registration for demo purposes
      setTimeout(() => {
        login({
          id: "user-" + Math.random().toString(36).substring(2, 9),
          name: name,
          email: email,
          iglBalance: 1000,
          isNewUser: true // This will trigger the welcome message
        });
        setIsLoading(false);
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      setIsLoading(false);
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex flex-grow">
        {/* Left side - Registration form */}
        <div className="flex-1 flex flex-col justify-center px-4 md:px-8 lg:px-12 py-12 bg-white">
          <div className="mx-auto w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h1>
              <p className="text-gray-600">
                Join Incipit Global and get <span className="font-semibold">$1,000 in free credits</span>
              </p>
            </div>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full name
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                  Confirm password
                </label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div className="flex items-center">
                <Checkbox
                  id="acceptTerms"
                  checked={acceptTerms}
                  onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                />
                <label htmlFor="acceptTerms" className="ml-2 block text-sm text-gray-700">
                  I agree to the{" "}
                  <Link to="/terms" className="text-igl-purple hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-igl-purple hover:underline">
                    Privacy Policy
                  </Link>
                </label>
              </div>
              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-igl-purple to-igl-blue text-white"
                disabled={isLoading || !acceptTerms}
              >
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
              
              <div className="text-center text-sm text-gray-600">
                By signing up, you'll receive <span className="font-semibold">1,000 free IGL tokens</span> to explore our premium features!
              </div>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-igl-purple hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
        
        {/* Right side - Promotional content */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-igl-purple to-igl-blue">
          <div className="h-full flex flex-col justify-center px-12 py-12 text-white">
            <div className="max-w-lg mx-auto">
              <div className="mb-8">
                <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white font-medium mb-4">
                  Premium IP Licensing Platform
                </span>
                <h2 className="text-4xl font-bold mb-4">
                  Join the future of IP management
                </h2>
                <p className="text-lg text-white/80">
                  Create, manage, license, and monetize your intellectual property with our comprehensive platform.
                </p>
              </div>
              
              <div className="p-6 bg-white/10 backdrop-blur-sm rounded-xl mb-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-white/20 p-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <path d="M12 2v20"></path>
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      $1,000 in Free Credits
                    </h3>
                    <p className="text-white/70">
                      New users receive <span className="text-white font-bold">1,000 IGL tokens</span> to explore our premium features and start monetizing their intellectual property.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">IP Registration</h4>
                  <p className="text-sm text-white/70">Secure and protect your intellectual property</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Smart Licensing</h4>
                  <p className="text-sm text-white/70">Create and manage licensing agreements</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Global Marketplace</h4>
                  <p className="text-sm text-white/70">Connect with potential licensees worldwide</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Royalty Management</h4>
                  <p className="text-sm text-white/70">Track and collect royalties automatically</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Register;
