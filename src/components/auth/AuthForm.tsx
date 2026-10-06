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
        description: 'Welcome to Licenseme — your account is ready.',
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
    <div className="min-h-screen flex lm-page">
      {/* Left Panel - Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col p-6 md:p-12 bg-background/70 backdrop-blur-xl border-r border-lm-line/60">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 mb-12">
          <span className="h-9 w-9 rounded-xl bg-lm-ink text-background grid place-items-center font-display text-xl">L</span>
          <span className="font-display text-3xl text-lm-ink">Licenseme</span>
        </Link>

        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          {mode === 'forgot' ? (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-lm-ink rounded-2xl flex items-center justify-center mx-auto mb-4 ">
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
                  <button onClick={() => setMode('signin')} className="text-lm-accent hover:underline text-sm w-full text-center">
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
                      className="h-12 bg-muted/30 border-border/50 rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 rounded-full bg-lm-ink hover:bg-lm-ink/90 text-background transition-all hover:-translate-y-0.5 hover:shadow-xl font-medium"
                    disabled={isSubmitting || loading}
                  >
                    {isSubmitting ? "Sending..." : "Send Reset Link"}
                  </Button>
                  <button type="button" onClick={() => setMode('signin')} className="text-lm-accent hover:underline text-sm w-full text-center">
                    Back to Sign In
                  </button>
                </form>
              )}
            </>
          ) : mode === 'signup' ? (
            <>
              <div className="mb-8">
                <h1 className="font-display text-5xl tracking-tight text-lm-ink mb-2">Create your account</h1>
                <p className="text-muted-foreground">
                  Join Licenseme and start licensing your IP worldwide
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
                    className="h-12 bg-background/80 border-lm-line rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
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
                    className="h-12 bg-background/80 border-lm-line rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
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
                      className="h-12 pr-10 bg-background/80 border-lm-line rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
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
                      className="h-12 pr-10 bg-background/80 border-lm-line rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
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
                    <SelectTrigger className="h-12 bg-background/80 border-lm-line">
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
                    <Link to="/terms" className="text-lm-accent hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-lm-accent hover:underline">Privacy Policy</Link>
                  </Label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-full bg-lm-ink hover:bg-lm-ink/90 text-background transition-all hover:-translate-y-0.5 hover:shadow-xl font-medium text-base"
                  disabled={isSubmitting || loading}
                >
                  {isSubmitting ? 'Creating account...' : 'Create account'}
                </Button>

                

                <p className="text-center text-sm text-muted-foreground pt-2">
                  Already have an account?{' '}
                  <button type="button" onClick={() => setMode('signin')} className="text-lm-accent font-medium hover:underline">
                    Sign in
                  </button>
                </p>
              </form>
            </>
          ) : (
            <>
              <div className="mb-8">
                <h1 className="font-display text-5xl tracking-tight text-lm-ink mb-2">Welcome back</h1>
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
                      className="h-12 pl-10 bg-background/80 border-lm-line rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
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
                      className="text-sm text-lm-accent hover:underline"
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
                      className="h-12 pl-10 pr-10 bg-background/80 border-lm-line rounded-xl focus-visible:ring-lm-accent/30 focus:border-lm-accent"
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
                  className="w-full h-12 rounded-full bg-lm-ink hover:bg-lm-ink/90 text-background transition-all hover:-translate-y-0.5 hover:shadow-xl font-medium text-base"
                  disabled={isSubmitting || loading}
                >
                  {isSubmitting ? 'Signing in...' : 'Sign in'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-center text-sm text-muted-foreground pt-2">
                  Don't have an account?{' '}
                  <button type="button" onClick={() => setMode('signup')} className="text-lm-accent font-medium hover:underline">
                    Create account
                  </button>
                </p>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          © 2026 Licenseme. All rights reserved.
        </p>
      </div>

      {/* Right Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden p-12 items-center justify-center">
        <div className="relative z-10 w-full max-w-lg space-y-8">
          <span className="lm-eyebrow">Global IP Licensing</span>
          <h2 className="font-display text-5xl xl:text-6xl leading-[1.05] tracking-tight text-lm-ink">
            Every idea deserves a <span className="lm-shimmer bg-clip-text text-transparent">fair, provable</span> deal.
          </h2>
          <p className="text-lg text-lm-body">Register, license and monetize your intellectual property across every territory — from one workspace.</p>

          <div className="lm-glass p-6 space-y-4 transition-transform duration-500 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-lm-body">Active deal</p>
                <p className="font-semibold text-lm-ink">Character IP × Apparel · EU + APAC</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lm-mint/10 px-3 py-1 text-xs font-semibold text-lm-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-lm-mint animate-pulse" /> Running
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div><p className="text-lm-body text-xs">Royalty</p><p className="font-semibold text-lm-ink">8.5%</p></div>
              <div><p className="text-lm-body text-xs">Territories</p><p className="font-semibold text-lm-ink">14</p></div>
              <div><p className="text-lm-body text-xs">Paid YTD</p><p className="font-semibold text-lm-ink">$412K</p></div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-lm-body mb-1"><span>Advance recouped</span><span>78%</span></div>
              <div className="h-2 rounded-full bg-lm-line/60 overflow-hidden"><div className="h-full w-[78%] rounded-full bg-gradient-to-r from-lm-accent to-lm-warm" /></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <div key={index} className="lm-glass rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-lm-accent/40">
                <feature.icon className="h-5 w-5 text-lm-accent mb-2" />
                <h4 className="font-semibold text-sm text-lm-ink">{feature.title}</h4>
                <p className="text-lm-body text-xs mt-0.5">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};