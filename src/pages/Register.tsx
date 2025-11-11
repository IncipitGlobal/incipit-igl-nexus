import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useMultiRoleAuth, AppRole } from "@/contexts/MultiRoleAuthContext";
import { toast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { 
  Building, 
  Factory, 
  Store, 
  Briefcase, 
  User, 
  CheckCircle2,
  ArrowRight,
  Shield
} from "lucide-react";

// Validation schema
const registerSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100, "First name must be less than 100 characters"),
  lastName: z.string().trim().min(1, "Last name is required").max(100, "Last name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128, "Password must be less than 128 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: z.string(),
  role: z.string().min(1, "Please select a role")
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});

const Register = () => {
  const { t } = useTranslation();
  const { signUp } = useMultiRoleAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "" as AppRole | "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const roleOptions = [
    {
      value: "licensor" as AppRole,
      label: t('auth.roles.licensor'),
      icon: Building,
      description: "Own and license intellectual property",
      color: "from-blue-500 to-blue-600"
    },
    {
      value: "licensee" as AppRole,
      label: t('auth.roles.licensee'),
      icon: Store,
      description: "License IP for your products",
      color: "from-purple-500 to-purple-600"
    },
    {
      value: "factory" as AppRole,
      label: t('auth.roles.factory'),
      icon: Factory,
      description: "Manufacture licensed products",
      color: "from-orange-500 to-orange-600"
    },
    {
      value: "service_provider" as AppRole,
      label: t('auth.roles.service_provider'),
      icon: Briefcase,
      description: "Provide IP-related services",
      color: "from-green-500 to-green-600"
    },
    {
      value: "consumer" as AppRole,
      label: t('auth.roles.consumer'),
      icon: User,
      description: "Discover and purchase licensed products",
      color: "from-pink-500 to-pink-600"
    },
    {
      value: "professional" as AppRole,
      label: t('auth.roles.professional'),
      icon: Shield,
      description: "Professional IP management",
      color: "from-indigo-500 to-indigo-600"
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    const validation = registerSchema.safeParse(formData);
    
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

    const { error } = await signUp(formData.email, formData.password, {
      first_name: formData.firstName,
      last_name: formData.lastName,
      role: formData.role as AppRole
    });

    if (error) {
      toast({
        title: t('common.error'),
        description: error.message || "Failed to create account",
        variant: "destructive"
      });
      setIsLoading(false);
    } else {
      toast({
        title: t('common.success'),
        description: "Account created successfully! Welcome to Incipit Global.",
      });
      
      const rolesNeedingSetup = ['licensor', 'licensee', 'service_provider', 'factory'];
      if (rolesNeedingSetup.includes(formData.role)) {
        navigate('/profile-setup');
      } else {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex flex-grow">
        {/* Left side - Registration form */}
        <div className="flex-1 flex flex-col justify-center px-4 md:px-8 lg:px-12 py-12 bg-background">
          <div className="mx-auto w-full max-w-xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Create your account</h1>
              <p className="text-muted-foreground">
                Join the global IP licensing ecosystem
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{t('auth.firstName')}</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">{t('auth.lastName')}</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">{t('auth.email')}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">{t('auth.password')}</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                />
              </div>
              
              <div className="space-y-3">
                <Label>{t('auth.selectRole')}</Label>
                <div className="grid grid-cols-2 gap-3">
                  {roleOptions.map((role) => {
                    const Icon = role.icon;
                    const isSelected = formData.role === role.value;
                    return (
                      <Card
                        key={role.value}
                        className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                          isSelected 
                            ? 'border-primary ring-2 ring-primary' 
                            : 'border-border'
                        }`}
                        onClick={() => setFormData({ ...formData, role: role.value })}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`rounded-lg p-2 bg-gradient-to-br ${role.color}`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-semibold text-sm text-foreground">{role.label}</h3>
                              {isSelected && <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{role.description}</p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
              
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Creating account..." : "Create account"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
        
        {/* Right side - Benefits */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-primary to-primary/80">
          <div className="h-full flex flex-col justify-center px-12 py-12 text-primary-foreground">
            <div className="max-w-lg mx-auto">
              <div className="mb-8">
                <span className="inline-block px-4 py-2 rounded-full bg-background/10 backdrop-blur-sm font-medium mb-4">
                  Welcome to Incipit Global
                </span>
                <h2 className="text-4xl font-bold mb-4">
                  Join the future of IP licensing
                </h2>
                <p className="text-lg text-primary-foreground/80">
                  Start with 1,000 IGL tokens ($1,000 value) to explore our platform and connect with the global IP ecosystem.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-background/20 p-3 flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Free Welcome Bonus</h3>
                    <p className="text-primary-foreground/70">
                      Get 1,000 IGL tokens when you sign up to explore all platform features
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-background/20 p-3 flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Global Marketplace</h3>
                    <p className="text-primary-foreground/70">
                      Access thousands of IP assets and connect with verified partners worldwide
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-background/20 p-3 flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Smart Contracts</h3>
                    <p className="text-primary-foreground/70">
                      Automate licensing agreements and ensure secure, transparent transactions
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-background/20 p-3 flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">AI-Powered Tools</h3>
                    <p className="text-primary-foreground/70">
                      Discover opportunities and optimize your IP portfolio with advanced analytics
                    </p>
                  </div>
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
