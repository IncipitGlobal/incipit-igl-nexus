import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Mail, 
  Lock, 
  ArrowRight,
  User,
  KeyRound,
  DollarSign,
  Shield,
  FileText,
  Globe,
  Coins,
  CheckCircle2,
  Eye,
  EyeOff
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/integrations/supabase/client';

type SignupRole = 'consumer' | 'licensor' | 'licensee' | 'factory' | 'service_provider';

interface AuthFormProps {
  initialMode?: 'signin' | 'signup';
}

const roleOptions: { value: SignupRole; label: string; description: string }[] = [
  { value: 'consumer', label: 'Consumer', description: 'Browse and purchase licensed products' },
  { value: 'licensor', label: 'Licensor', description: 'Own and license intellectual property' },
  { value: 'licensee', label: 'Licensee', description: 'License IP for your products' },
  { value: 'factory', label: 'Factory', description: 'Manufacture licensed products' },
  { value: 'service_provider', label: 'Service Provider', description: 'Offer IP-related services' },
];

export const AuthForm: React.FC<AuthFormProps> = ({ initialMode = 'signin' }) => {
  const { signIn, signUp, loading } = useMultiRoleAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [selectedRole, setSelectedRole] = useState<SignupRole>('consumer');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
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

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      setIsSubmitting(false);
      return;
    }

    if (!agreedToTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy");
      setIsSubmitting(false);
      return;
    }

    const nameParts = formData.fullName.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    const { error } = await signUp(formData.email, formData.password, {
      first_name: firstName,
      last_name: lastName,
      role: selectedRole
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
        description: 'Account created successfully! You received 1,000 free IGL tokens.',
      });
      navigate('/dashboard');
    }
    
    setIsSubmitting(false);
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
    { icon: Shield, title: "IP Registration", description: "Secure and protect your intellectual property" },
    { icon: FileText, title: "Smart Licensing", description: "Create and manage licensing agreements" },
    { icon: Globe, title: "Global Marketplace", description: "Connect with potential licensees worldwide" },
    { icon: Coins, title: "Royalty Management", description: "Track and collect royalties automatically" }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col p-6 md:p-12 bg-white">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 mb-12">
          <span className="font-bold text-2xl text-igl-purple">Incipit</span>
          <span className="font-bold text-2xl text-igl-blue">Global</span>
        </Link>

        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          {mode === 'forgot' ? (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-igl-purple to-igl-blue rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-igl-purple/20">
                  <KeyRound className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-2">Reset Password</h1>
                <p className="text-muted-foreground">Enter your email to receive a reset link</p>
              </div>
              
              {resetSent ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                    <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                    <p className="text-green-700 font-medium">Password reset email sent!</p>
                    <p className="text-green-600 text-sm mt-1">Check your inbox and follow the link.</p>
                  </div>
                  <Button variant="outline" onClick={() => setResetSent(false)} className="w-full h-12">
                    Send Another Email
                  </Button>
                  <button onClick={() => setMode('signin')} className="text-igl-purple hover:underline text-sm w-full text-center">
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <form onSubmit={handleForgotPassword} className="space-y-6">
                  {error && (
                    <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                      <p className="text-destructive text-sm">{error}</p>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="reset-email">Email address</Label>
                    <Input
                      id="reset-email"
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 bg-muted/30 border-border/50 focus:border-igl-purple"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-gradient-to-r from-igl-purple to-igl-blue hover:opacity-90 text-white font-medium"
                    disabled={isSubmitting || loading}
                  >
                    {isSubmitting ? "Sending..." : "Send Reset Link"}
                  </Button>
                  <button type="button" onClick={() => setMode('signin')} className="text-igl-purple hover:underline text-sm w-full text-center">
                    Back to Sign In
                  </button>
                </form>
              )}
            </>
          ) : mode === 'signup' ? (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">Create your account</h1>
                <p className="text-muted-foreground">
                  Join Incipit Global and get <span className="font-semibold text-foreground">$1,000 in free credits</span>
                </p>
              </div>

              <form onSubmit={handleSignUp} className="space-y-5">
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                    <p className="text-destructive text-sm">{error}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="John Smith"
                    className="h-12 bg-white border-border/80 focus:border-igl-purple"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email address</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-12 bg-white border-border/80 focus:border-igl-purple"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-12 pr-10 bg-white border-border/80 focus:border-igl-purple"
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
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm password</Label>
                  <div className="relative">
                    <Input
                      id="confirm-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-12 pr-10 bg-white border-border/80 focus:border-igl-purple"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>I am a...</Label>
                  <Select value={selectedRole} onValueChange={(value: SignupRole) => setSelectedRole(value)}>
                    <SelectTrigger className="h-12 bg-white border-border/80">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roleOptions.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          <div className="flex flex-col">
                            <span className="font-medium">{role.label}</span>
                            <span className="text-xs text-muted-foreground">{role.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox 
                    id="terms" 
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                    className="mt-1"
                  />
                  <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                    I agree to the{' '}
                    <Link to="/terms" className="text-igl-purple hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-igl-purple hover:underline">Privacy Policy</Link>
                  </Label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-igl-purple to-igl-blue hover:opacity-90 text-white font-medium text-base"
                  disabled={isSubmitting || loading}
                >
                  {isSubmitting ? 'Creating account...' : 'Create account'}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  By signing up, you'll receive <span className="font-semibold text-foreground">1,000 free IGL tokens</span> to explore our premium features!
                </p>

                <p className="text-center text-sm text-muted-foreground pt-2">
                  Already have an account?{' '}
                  <button type="button" onClick={() => setMode('signin')} className="text-igl-purple font-medium hover:underline">
                    Sign in
                  </button>
                </p>
              </form>
            </>
          ) : (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back</h1>
                <p className="text-muted-foreground">Sign in to continue to your dashboard</p>
              </div>

              <form onSubmit={handleSignIn} className="space-y-5">
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                    <p className="text-destructive text-sm">{error}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 pl-10 bg-white border-border/80 focus:border-igl-purple"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="signin-password">Password</Label>
                    <button 
                      type="button" 
                      onClick={() => setMode('forgot')} 
                      className="text-sm text-igl-purple hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="signin-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="h-12 pl-10 pr-10 bg-white border-border/80 focus:border-igl-purple"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-igl-purple to-igl-blue hover:opacity-90 text-white font-medium text-base"
                  disabled={isSubmitting || loading}
                >
                  {isSubmitting ? 'Signing in...' : 'Sign in'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-center text-sm text-muted-foreground pt-2">
                  Don't have an account?{' '}
                  <button type="button" onClick={() => setMode('signup')} className="text-igl-purple font-medium hover:underline">
                    Create account
                  </button>
                </p>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          © 2024 Incipit Global. All rights reserved.
        </p>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-igl-purple via-igl-blue to-igl-purple relative overflow-hidden p-12">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-between text-white w-full">
          {/* Top Badge */}
          <div className="flex justify-end">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              Premium IP Licensing Platform
            </span>
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl xl:text-5xl font-bold leading-tight mb-4">
                Join the future of IP management
              </h2>
              <p className="text-lg text-white/80 max-w-lg">
                Create, manage, license, and monetize your intellectual property with our comprehensive platform.
              </p>
            </div>

            {/* Free Credits Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">$1,000 in Free Credits</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    New users receive <span className="font-semibold">1,000 IGL tokens</span> to explore our premium features and start monetizing their intellectual property.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/15 transition-colors"
                >
                  <h4 className="font-semibold mb-1">{feature.title}</h4>
                  <p className="text-white/70 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom spacer */}
          <div />
        </div>
      </div>
    </div>
  );
};