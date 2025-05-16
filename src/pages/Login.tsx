
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useUser } from "@/contexts/UserContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    
    try {
      // In a real app, this would be an API call
      // Mocking a successful login for demo purposes
      setTimeout(() => {
        login({
          id: "user-" + Math.random().toString(36).substring(2, 9),
          name: email.split('@')[0],
          email: email,
          iglBalance: 1000,
          isNewUser: false
        });
        setIsLoading(false);
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      setIsLoading(false);
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex flex-grow">
        {/* Left side - Login form */}
        <div className="flex-1 flex flex-col justify-center px-4 md:px-8 lg:px-12 py-12 bg-white">
          <div className="mx-auto w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h1>
              <p className="text-gray-600">
                Sign in to access your dashboard
              </p>
            </div>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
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
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <a href="#" className="text-sm font-medium text-igl-purple hover:underline">
                    Forgot password?
                  </a>
                </div>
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
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Checkbox
                    id="remember"
                    checked={remember}
                    onCheckedChange={(checked) => setRemember(checked as boolean)}
                  />
                  <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
              </div>
              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-igl-purple to-igl-blue text-white"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <Link to="/register" className="font-medium text-igl-purple hover:underline">
                  Sign up now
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
                  Revolutionize the way you manage intellectual property
                </h2>
                <p className="text-lg text-white/80">
                  Join thousands of brands and creators who trust Incipit Global for IP management, licensing, and monetization.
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
                      Free Credit for New Users
                    </h3>
                    <p className="text-white/70">
                      Get <span className="text-white font-bold">1,000 IGL tokens ($1,000 value)</span> when you sign up for a new account. Perfect for testing our premium features!
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Global Reach</h4>
                  <p className="text-sm text-white/70">Connect with licensees and licensors worldwide</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Automated Licensing</h4>
                  <p className="text-sm text-white/70">Streamline agreements with smart contracts</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Revenue Tracking</h4>
                  <p className="text-sm text-white/70">Real-time analytics on your IP portfolio</p>
                </div>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Contract Generation</h4>
                  <p className="text-sm text-white/70">Create legal agreements with AI assistance</p>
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

export default Login;
