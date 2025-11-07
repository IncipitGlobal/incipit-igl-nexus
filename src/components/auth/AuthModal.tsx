
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Eye, EyeOff, Mail, Lock, User, Building2, Globe } from 'lucide-react';
import { useMultiRoleAuth, type AppRole } from '@/contexts/MultiRoleAuthContext';
import { toast } from '@/hooks/use-toast';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

type AuthMode = 'signin' | 'signup' | 'forgot';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialMode = 'signin' }) => {
  const { signIn, signUp } = useMultiRoleAuth();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    website: '',
    userRole: 'professional' as 'consumer' | 'professional'
  });

  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    feedback: ''
  });

  // Reset form when modal opens or mode changes
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setFormData({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        website: '',
        userRole: 'professional'
      });
      setPasswordStrength({ score: 0, feedback: '' });
      setShowPassword(false);
      setShowConfirmPassword(false);
    }
  }, [isOpen, initialMode]);

  // Reset form when mode changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      password: '',
      confirmPassword: ''
    }));
    setPasswordStrength({ score: 0, feedback: '' });
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [mode]);

  const validatePasswordStrength = (password: string) => {
    let score = 0;
    let feedback = '';

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

    switch (score) {
      case 0:
      case 1:
        feedback = 'Very weak password';
        break;
      case 2:
        feedback = 'Weak password';
        break;
      case 3:
        feedback = 'Fair password';
        break;
      case 4:
        feedback = 'Strong password';
        break;
      case 5:
        feedback = 'Very strong password';
        break;
    }

    setPasswordStrength({ score, feedback });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'password') {
      validatePasswordStrength(value);
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      toast({
        title: "Email Required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    // For local auth, we can't actually reset passwords, so just show a message
    toast({
      title: "Password Reset",
      description: "Password reset is not available in local mode. Please contact support.",
    });
    setMode('signin');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'forgot') {
      handleForgotPassword();
      return;
    }

    if (mode === 'signup') {
      if (formData.password !== formData.confirmPassword) {
        toast({
          title: "Password Mismatch",
          description: "Passwords do not match.",
          variant: "destructive",
        });
        return;
      }

      if (passwordStrength.score < 3) {
        toast({
          title: "Weak Password",
          description: "Please choose a stronger password.",
          variant: "destructive",
        });
        return;
      }

      if (!formData.firstName.trim() || !formData.lastName.trim()) {
        toast({
          title: "Name Required",
          description: "Please enter your first and last name.",
          variant: "destructive",
        });
        return;
      }
    }

    try {
      setLoading(true);
      let result;

      if (mode === 'signin') {
        result = await signIn(formData.email, formData.password);
      } else {
        // For signup, focus on professional users for now
        const userData = {
          first_name: formData.firstName.trim(),
          last_name: formData.lastName.trim(),
          role: 'professional' as AppRole,
          ...(formData.website.trim() && { website: formData.website.trim() })
        };
        
        console.log('Signup userData:', userData);
        result = await signUp(formData.email, formData.password, userData);
      }

      if (result.error) {
        throw result.error;
      }

      onClose();
    } catch (error: any) {
      console.error('Authentication error:', error);
      toast({
        title: "Authentication Error",
        description: error.message || "An error occurred during authentication",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    switch (passwordStrength.score) {
      case 0:
      case 1:
        return 'bg-red-500';
      case 2:
        return 'bg-orange-500';
      case 3:
        return 'bg-yellow-500';
      case 4:
      case 5:
        return 'bg-green-500';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white/95 backdrop-blur-md border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center gradient-text">
            {mode === 'signin' && 'Welcome Back'}
            {mode === 'signup' && 'Join Incipit Global'}
            {mode === 'forgot' && 'Reset Password'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Local Authentication</span>
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-1">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="pl-10 h-9"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <>
              {/* Password Field */}
              <div className="space-y-1">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10 h-9"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                
                {mode === 'signup' && formData.password && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Password strength</span>
                      <span className={passwordStrength.score >= 3 ? 'text-green-600' : 'text-red-600'}>
                        {passwordStrength.feedback}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <div 
                        className={`h-1 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                        style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {mode === 'signin' && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs text-igl-purple hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {mode === 'signup' && (
                <>
                  {/* Confirm Password */}
                  <div className="space-y-1">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="pl-10 pr-10 h-9"
                        placeholder="Confirm your password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                        First Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className="pl-10 h-9"
                          placeholder="First name"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                        Last Name
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          className="pl-10 h-9"
                          placeholder="Last name"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Account Type - Fixed to Professional for now */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">Account Type</Label>
                    <div className="flex justify-center">
                      <Button
                        type="button"
                        variant="default"
                        className="justify-center h-9 bg-igl-purple hover:bg-igl-purple/90"
                        disabled
                      >
                        <Building2 className="w-4 h-4 mr-2" />
                        Professional
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500 text-center">
                      Currently focusing on Professional accounts
                    </p>
                  </div>

                  {/* Website Field for Professionals */}
                  <div className="space-y-1">
                    <Label htmlFor="website" className="text-sm font-medium text-gray-700">
                      Website (Optional)
                    </Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <Input
                        id="website"
                        type="url"
                        value={formData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        className="pl-10 h-9"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-igl-purple to-igl-blue hover:opacity-90 h-9 mt-4"
            disabled={loading}
          >
            {loading ? 'Processing...' : (
              mode === 'signin' ? 'Sign In' : 
              mode === 'signup' ? 'Create Account' : 
              'Send Reset Email'
            )}
          </Button>

          {/* Mode Switch Links */}
          <div className="text-center space-y-1 text-xs">
            {mode === 'signin' && (
              <p className="text-gray-600">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-igl-purple hover:underline font-medium"
                >
                  Sign up
                </button>
              </p>
            )}
            
            {mode === 'signup' && (
              <p className="text-gray-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="text-igl-purple hover:underline font-medium"
                >
                  Sign in
                </button>
              </p>
            )}
            
            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="text-igl-purple hover:underline"
              >
                Back to sign in
              </button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
