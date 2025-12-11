import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Mail, 
  Lock, 
  Building, 
  UserCheck,
  Shield,
  ArrowRight,
  User,
  KeyRound,
  Globe,
  Sparkles,
  CheckCircle2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/integrations/supabase/client';

interface AuthFormProps {
  initialMode?: 'signin' | 'signup';
}

export const AuthForm: React.FC<AuthFormProps> = ({ initialMode = 'signin' }) => {
  const { signIn, signUp, loading } = useMultiRoleAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'consumer' as 'admin' | 'licensor' | 'licensee' | 'service_provider' | 'factory' | 'consumer' | 'professional'
  });
  
  const [adminFormData, setAdminFormData] = useState({
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@platform.com',
    password: 'admin123'
  });
  
  const [resetEmail, setResetEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const { error } = await signIn(formData.email, formData.password);
    
    if (error) {
      setError(error.message);
    } else {
      navigate('/dashboard');
    }
    
    setIsSubmitting(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const { error } = await signUp(formData.email, formData.password, {
      first_name: formData.firstName,
      last_name: formData.lastName,
      role: formData.role
    });
    
    if (error) {
      setError(error.message || 'Failed to sign up');
      toast({
        title: t('common.error'),
        description: error.message || 'Failed to sign up',
        variant: 'destructive'
      });
    } else {
      toast({
        title: t('common.success'),
        description: 'Account created successfully!',
      });
      
      const rolesNeedingSetup = ['licensor', 'licensee', 'service_provider', 'factory'];
      if (rolesNeedingSetup.includes(formData.role)) {
        navigate('/profile-setup');
      } else {
        navigate('/dashboard');
      }
    }
    
    setIsSubmitting(false);
  };

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const { error } = await signUp(adminFormData.email, adminFormData.password, {
        first_name: adminFormData.firstName,
        last_name: adminFormData.lastName,
        role: 'admin'
      });

      if (error) {
        throw error;
      }

      toast({
        title: "Admin User Created!",
        description: `Admin user created successfully.`,
      });

      navigate('/dashboard');

    } catch (error: any) {
      setError(error.message || "Failed to create admin user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: `${window.location.origin}/auth`,
      });

      if (error) throw error;

      setResetSent(true);
      toast({
        title: "Reset Email Sent",
        description: "Check your email for the password reset link.",
      });
    } catch (error: any) {
      setError(error.message || "Failed to send reset email");
    } finally {
      setIsSubmitting(false);
    }
  };

  const features = [
    "Global IP Registry with AI-powered search",
    "Secure licensing & agreement management",
    "Real-time portfolio analytics",
    "Wallet & token management"
  ];

  const roleOptions = [
    { value: 'consumer', label: t('auth.roles.consumer'), icon: UserCheck, description: 'Browse and discover IPs' },
    { value: 'professional', label: t('auth.roles.professional'), icon: User, description: 'Professional IP services' },
    { value: 'licensor', label: t('auth.roles.licensor'), icon: Building, description: 'License your IP portfolio' },
    { value: 'licensee', label: t('auth.roles.licensee'), icon: Building, description: 'Acquire IP licenses' },
    { value: 'service_provider', label: t('auth.roles.service_provider'), icon: Building, description: 'Offer IP services' },
    { value: 'factory', label: t('auth.roles.factory'), icon: Building, description: 'Manufacturing partner' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-igl-gray-dark via-igl-purple-dark to-igl-gray-dark relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-igl-purple rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-igl-blue rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-igl-purple to-igl-blue rounded-xl flex items-center justify-center shadow-lg">
              <Globe className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-2xl">IGL Platform</span>
              <p className="text-sm text-white/60">Intellectual Property Management</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold leading-tight mb-4">
                Manage Your <br />
                <span className="bg-gradient-to-r from-igl-purple to-igl-blue bg-clip-text text-transparent">
                  Intellectual Property
                </span>
                <br />With Confidence
              </h1>
              <p className="text-lg text-white/70 max-w-md">
                The all-in-one platform for IP registration, licensing, and monetization. 
                Join thousands of creators protecting their innovations.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-to-r from-igl-purple to-igl-blue rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-white/80">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center space-x-2 text-white/40 text-sm">
            <Sparkles className="h-4 w-4" />
            <span>Trusted by 10,000+ IP professionals worldwide</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth Forms */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-igl-purple to-igl-blue rounded-xl flex items-center justify-center">
              <Globe className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-igl-purple to-igl-blue bg-clip-text text-transparent">
              IGL Platform
            </span>
          </div>

          <Card className="border-0 shadow-xl shadow-black/5">
            <CardHeader className="text-center pb-2">
              <h2 className="text-2xl font-bold text-foreground">
                Welcome back
              </h2>
              <p className="text-muted-foreground text-sm">
                Sign in to continue to your dashboard
              </p>
            </CardHeader>
            
            <CardContent className="pt-4">
              <Tabs defaultValue={initialMode} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1 rounded-lg">
                  <TabsTrigger 
                    value="signin" 
                    className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm"
                  >
                    Sign In
                  </TabsTrigger>
                  <TabsTrigger 
                    value="signup"
                    className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm"
                  >
                    Sign Up
                  </TabsTrigger>
                  <TabsTrigger 
                    value="forgot"
                    className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm"
                  >
                    Reset
                  </TabsTrigger>
                </TabsList>
                
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                    <p className="text-destructive text-sm">{error}</p>
                  </div>
                )}
                
                {/* Sign In Tab */}
                <TabsContent value="signin" className="space-y-4">
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email" className="text-sm font-medium">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signin-email"
                          type="email"
                          placeholder="name@example.com"
                          className="pl-10 h-11 bg-muted/30 border-border/50 focus:border-igl-purple focus:ring-igl-purple/20"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="signin-password" className="text-sm font-medium">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signin-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          className="pl-10 pr-10 h-11 bg-muted/30 border-border/50 focus:border-igl-purple focus:ring-igl-purple/20"
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-11 bg-gradient-to-r from-igl-purple to-igl-blue hover:from-igl-purple-dark hover:to-igl-blue text-white font-medium shadow-lg shadow-igl-purple/20"
                      disabled={isSubmitting || loading}
                    >
                      {isSubmitting ? 'Signing in...' : 'Sign In'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border/50" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-10" disabled>
                      <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Google
                    </Button>
                    <Button variant="outline" className="h-10" disabled>
                      <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </Button>
                  </div>
                </TabsContent>
                
                {/* Sign Up Tab */}
                <TabsContent value="signup" className="space-y-4">
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm font-medium">First Name</Label>
                        <Input
                          id="firstName"
                          placeholder="John"
                          className="h-10 bg-muted/30 border-border/50 focus:border-igl-purple"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm font-medium">Last Name</Label>
                        <Input
                          id="lastName"
                          placeholder="Doe"
                          className="h-10 bg-muted/30 border-border/50 focus:border-igl-purple"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-sm font-medium">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="name@example.com"
                          className="pl-10 h-10 bg-muted/30 border-border/50 focus:border-igl-purple"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-sm font-medium">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password"
                          className="pl-10 pr-10 h-10 bg-muted/30 border-border/50 focus:border-igl-purple"
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">Must be at least 6 characters</p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="userRole" className="text-sm font-medium">Account Type</Label>
                      <Select 
                        value={formData.role} 
                        onValueChange={(value) => handleInputChange('role', value)}
                      >
                        <SelectTrigger className="h-10 bg-muted/30 border-border/50 focus:border-igl-purple">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {roleOptions.map((role) => (
                            <SelectItem key={role.value} value={role.value}>
                              <div className="flex items-center space-x-2">
                                <role.icon className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <span className="font-medium">{role.label}</span>
                                  <span className="text-xs text-muted-foreground ml-2">- {role.description}</span>
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full h-11 bg-gradient-to-r from-igl-purple to-igl-blue hover:from-igl-purple-dark hover:to-igl-blue text-white font-medium shadow-lg shadow-igl-purple/20"
                      disabled={isSubmitting || loading}
                    >
                      {isSubmitting ? 'Creating account...' : 'Create Account'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      By signing up, you agree to our{' '}
                      <a href="/terms" className="text-igl-purple hover:underline">Terms of Service</a>
                      {' '}and{' '}
                      <a href="/privacy" className="text-igl-purple hover:underline">Privacy Policy</a>
                    </p>
                  </form>
                </TabsContent>

                {/* Forgot Password Tab */}
                <TabsContent value="forgot" className="space-y-4">
                  <div className="text-center mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-igl-purple to-igl-blue rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-igl-purple/20">
                      <KeyRound className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">Reset Password</h3>
                    <p className="text-sm text-muted-foreground">Enter your email to receive a reset link</p>
                  </div>
                  
                  {resetSent ? (
                    <div className="space-y-4">
                      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center">
                        <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                        <p className="text-green-700 dark:text-green-400 text-sm font-medium">
                          Password reset email sent!
                        </p>
                        <p className="text-green-600 dark:text-green-500 text-xs mt-1">
                          Check your inbox and follow the link to reset your password.
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        onClick={() => setResetSent(false)}
                        className="w-full h-10"
                      >
                        Send Another Email
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleForgotPassword} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="reset-email" className="text-sm font-medium">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="reset-email"
                            type="email"
                            placeholder="name@example.com"
                            className="pl-10 h-11 bg-muted/30 border-border/50 focus:border-igl-purple"
                            value={resetEmail}
                            onChange={(e) => setResetEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full h-11 bg-gradient-to-r from-igl-purple to-igl-blue hover:from-igl-purple-dark hover:to-igl-blue text-white font-medium shadow-lg shadow-igl-purple/20"
                        disabled={isSubmitting || loading}
                      >
                        {isSubmitting ? "Sending..." : "Send Reset Link"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground mt-6">
            © 2024 IGL Platform. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};