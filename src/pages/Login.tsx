import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useMultiRoleAuth } from "@/contexts/MultiRoleAuthContext";
import { toast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { ArrowRight, Sparkles } from "lucide-react";

// Validation schema
const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  password: z.string().min(1, "Password is required")
});

const Login = () => {
  const { t } = useTranslation();
  const { signIn } = useMultiRoleAuth();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    const validation = loginSchema.safeParse({ email, password });
    
    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast({
        title: t('common.error'),
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }
    
    setIsLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      toast({
        title: t('common.error'),
        description: error.message || "Invalid email or password",
        variant: "destructive"
      });
      setIsLoading(false);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex flex-grow">
        {/* Left side - Login form */}
        <div className="flex-1 flex flex-col justify-center px-4 md:px-8 lg:px-12 py-12 bg-background">
          <div className="mx-auto w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back</h1>
              <p className="text-muted-foreground">
                Sign in to access your dashboard
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">{t('auth.email')}</Label>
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
                  <Label htmlFor="password">{t('auth.password')}</Label>
                  <a href="#" className="text-sm font-medium text-primary hover:underline">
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
                  <Label htmlFor="remember" className="ml-2 cursor-pointer">
                    Remember me
                  </Label>
                </div>
              </div>
              
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link to="/register" className="font-medium text-primary hover:underline">
                  Sign up now
                </Link>
              </p>
            </div>
          </div>
        </div>
        
        {/* Right side - Promotional content */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-primary to-primary/80">
          <div className="h-full flex flex-col justify-center px-12 py-12 text-primary-foreground">
            <div className="max-w-lg mx-auto">
              <div className="mb-8">
                <span className="inline-block px-4 py-2 rounded-full bg-background/10 backdrop-blur-sm font-medium mb-4">
                  Premium IP Licensing Platform
                </span>
                <h2 className="text-4xl font-bold mb-4">
                  Revolutionize the way you manage intellectual property
                </h2>
                <p className="text-lg text-primary-foreground/80">
                  Join thousands of brands and creators who trust Incipit Global for IP management, licensing, and monetization.
                </p>
              </div>
              
              <div className="p-6 bg-background/10 backdrop-blur-sm rounded-xl mb-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-background/20 p-3">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      Free Credit for New Users
                    </h3>
                    <p className="text-primary-foreground/70">
                      Get <span className="font-bold">1,000 IGL tokens ($1,000 value)</span> when you sign up for a new account. Perfect for testing our premium features!
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-background/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Global Reach</h4>
                  <p className="text-sm text-primary-foreground/70">Connect with licensees and licensors worldwide</p>
                </div>
                <div className="p-4 bg-background/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Automated Licensing</h4>
                  <p className="text-sm text-primary-foreground/70">Streamline agreements with smart contracts</p>
                </div>
                <div className="p-4 bg-background/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Revenue Tracking</h4>
                  <p className="text-sm text-primary-foreground/70">Real-time analytics on your IP portfolio</p>
                </div>
                <div className="p-4 bg-background/10 backdrop-blur-sm rounded-lg">
                  <h4 className="font-bold mb-1">Contract Generation</h4>
                  <p className="text-sm text-primary-foreground/70">Create legal agreements with AI assistance</p>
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
