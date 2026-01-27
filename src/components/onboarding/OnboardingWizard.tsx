import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Building2, 
  User, 
  MapPin, 
  Globe, 
  FileText, 
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Factory,
  Briefcase,
  Store
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { countries } from '@/data/countries';

type OnboardingRole = 'licensor' | 'licensee' | 'factory' | 'service_provider';

interface OnboardingWizardProps {
  role: OnboardingRole;
  onComplete?: () => void;
}

const roleConfig: Record<OnboardingRole, {
  title: string;
  description: string;
  icon: React.ElementType;
  steps: string[];
  color: string;
}> = {
  licensor: {
    title: 'Licensor Onboarding',
    description: 'Set up your IP licensing business profile',
    icon: Briefcase,
    steps: ['Company Info', 'Portfolio Details', 'Verification', 'Complete'],
    color: 'from-purple-500 to-blue-500'
  },
  licensee: {
    title: 'Licensee Onboarding',
    description: 'Set up your licensing business profile',
    icon: Store,
    steps: ['Company Info', 'Business Details', 'Verification', 'Complete'],
    color: 'from-blue-500 to-cyan-500'
  },
  factory: {
    title: 'Factory Onboarding',
    description: 'Set up your manufacturing capabilities profile',
    icon: Factory,
    steps: ['Factory Info', 'Capabilities', 'Certifications', 'Complete'],
    color: 'from-orange-500 to-yellow-500'
  },
  service_provider: {
    title: 'Service Provider Onboarding',
    description: 'Set up your service business profile',
    icon: Building2,
    steps: ['Company Info', 'Services', 'Credentials', 'Complete'],
    color: 'from-green-500 to-emerald-500'
  }
};

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({ role, onComplete }) => {
  const navigate = useNavigate();
  const { user } = useMultiRoleAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const config = roleConfig[role];
  const RoleIcon = config.icon;
  
  const [formData, setFormData] = useState({
    // Common fields
    companyName: '',
    companyWebsite: '',
    address: '',
    city: '',
    country: '',
    taxId: '',
    // Licensor specific
    companyDescription: '',
    portfolioDescription: '',
    // Licensee specific
    businessType: '',
    industry: '',
    // Factory specific
    factoryName: '',
    productionCapacity: '',
    manufacturingCapabilities: [] as string[],
    certifications: [] as string[],
    // Service provider specific
    specialization: '',
    servicesOffered: [] as string[],
    // Verification
    agreeToTerms: false,
    verificationDocs: false,
  });

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleMultiSelect = (field: string, value: string) => {
    const current = formData[field as keyof typeof formData] as string[];
    if (current.includes(value)) {
      handleInputChange(field, current.filter(v => v !== value));
    } else {
      handleInputChange(field, [...current, value]);
    }
  };

  const handleNext = () => {
    if (currentStep < config.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({ title: 'Error', description: 'Please sign in first', variant: 'destructive' });
      return;
    }

    setIsSubmitting(true);

    try {
      let insertError: Error | null = null;

      switch (role) {
        case 'licensor':
          const { error: licError } = await supabase.from('licensor_profiles').upsert({
            user_id: user.id,
            company_name: formData.companyName,
            company_website: formData.companyWebsite,
            address: formData.address,
            city: formData.city,
            country: formData.country,
            tax_id: formData.taxId,
            company_description: formData.companyDescription,
            portfolio_description: formData.portfolioDescription,
          });
          if (licError) insertError = licError;
          break;
        case 'licensee':
          const { error: leeError } = await supabase.from('licensee_profiles').upsert({
            user_id: user.id,
            company_name: formData.companyName,
            company_website: formData.companyWebsite,
            address: formData.address,
            city: formData.city,
            country: formData.country,
            tax_id: formData.taxId,
            business_type: formData.businessType,
            industry: formData.industry,
          });
          if (leeError) insertError = leeError;
          break;
        case 'factory':
          const { error: facError } = await supabase.from('factory_profiles').upsert({
            user_id: user.id,
            factory_name: formData.factoryName || formData.companyName,
            factory_website: formData.companyWebsite,
            address: formData.address,
            city: formData.city,
            country: formData.country,
            tax_id: formData.taxId,
            production_capacity: formData.productionCapacity,
            manufacturing_capabilities: formData.manufacturingCapabilities,
            certifications: formData.certifications,
          });
          if (facError) insertError = facError;
          break;
        case 'service_provider':
          const { error: spError } = await supabase.from('service_provider_profiles').upsert({
            user_id: user.id,
            company_name: formData.companyName,
            company_website: formData.companyWebsite,
            address: formData.address,
            city: formData.city,
            country: formData.country,
            tax_id: formData.taxId,
            specialization: formData.specialization,
            services_offered: formData.servicesOffered,
          });
          if (spError) insertError = spError;
          break;
      }

      if (insertError) throw insertError;

      toast({
        title: 'Profile Created!',
        description: 'Your profile has been set up successfully.',
      });

      if (onComplete) {
        onComplete();
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Onboarding error:', error);
      toast({
        title: 'Error',
        description: 'Failed to save profile. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentStep + 1) / config.steps.length) * 100;

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">
                  {role === 'factory' ? 'Factory Name' : 'Company Name'} *
                </Label>
                <Input
                  id="companyName"
                  value={role === 'factory' ? formData.factoryName : formData.companyName}
                  onChange={(e) => handleInputChange(role === 'factory' ? 'factoryName' : 'companyName', e.target.value)}
                  placeholder="Enter your company name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyWebsite">Website</Label>
                <Input
                  id="companyWebsite"
                  value={formData.companyWebsite}
                  onChange={(e) => handleInputChange('companyWebsite', e.target.value)}
                  placeholder="https://example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Street address"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="City"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxId">Tax ID / VAT Number</Label>
              <Input
                id="taxId"
                value={formData.taxId}
                onChange={(e) => handleInputChange('taxId', e.target.value)}
                placeholder="Tax identification number"
              />
            </div>
          </div>
        );

      case 1:
        if (role === 'licensor') {
          return (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyDescription">Company Description</Label>
                <Textarea
                  id="companyDescription"
                  value={formData.companyDescription}
                  onChange={(e) => handleInputChange('companyDescription', e.target.value)}
                  placeholder="Describe your company and its IP assets..."
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="portfolioDescription">IP Portfolio Description</Label>
                <Textarea
                  id="portfolioDescription"
                  value={formData.portfolioDescription}
                  onChange={(e) => handleInputChange('portfolioDescription', e.target.value)}
                  placeholder="Describe your intellectual property portfolio..."
                  rows={4}
                />
              </div>
            </div>
          );
        }

        if (role === 'licensee') {
          return (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type</Label>
                <Select value={formData.businessType} onValueChange={(value) => handleInputChange('businessType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manufacturer">Manufacturer</SelectItem>
                    <SelectItem value="retailer">Retailer</SelectItem>
                    <SelectItem value="distributor">Distributor</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Select value={formData.industry} onValueChange={(value) => handleInputChange('industry', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fashion">Fashion & Apparel</SelectItem>
                    <SelectItem value="toys">Toys & Games</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="food">Food & Beverage</SelectItem>
                    <SelectItem value="home">Home & Living</SelectItem>
                    <SelectItem value="sports">Sports & Outdoor</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          );
        }

        if (role === 'factory') {
          const capabilities = ['Injection Molding', 'Textile Manufacturing', 'Electronics Assembly', '3D Printing', 'Metal Fabrication', 'Packaging'];
          return (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="productionCapacity">Production Capacity</Label>
                <Select value={formData.productionCapacity} onValueChange={(value) => handleInputChange('productionCapacity', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select capacity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Small (&lt; 10,000 units/month)</SelectItem>
                    <SelectItem value="medium">Medium (10,000 - 100,000 units/month)</SelectItem>
                    <SelectItem value="large">Large (&gt; 100,000 units/month)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Manufacturing Capabilities</Label>
                <div className="grid grid-cols-2 gap-2">
                  {capabilities.map((cap) => (
                    <div key={cap} className="flex items-center space-x-2">
                      <Checkbox
                        id={cap}
                        checked={formData.manufacturingCapabilities.includes(cap)}
                        onCheckedChange={() => handleMultiSelect('manufacturingCapabilities', cap)}
                      />
                      <Label htmlFor={cap} className="text-sm cursor-pointer">{cap}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        }

        if (role === 'service_provider') {
          const services = ['Legal Services', 'Design Services', 'Marketing', 'Fulfillment', 'Quality Control', 'Consulting'];
          return (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Select value={formData.specialization} onValueChange={(value) => handleInputChange('specialization', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialization" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="legal">Legal & Compliance</SelectItem>
                    <SelectItem value="design">Design & Creative</SelectItem>
                    <SelectItem value="marketing">Marketing & Branding</SelectItem>
                    <SelectItem value="logistics">Logistics & Fulfillment</SelectItem>
                    <SelectItem value="technology">Technology & Development</SelectItem>
                    <SelectItem value="consulting">Business Consulting</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Services Offered</Label>
                <div className="grid grid-cols-2 gap-2">
                  {services.map((service) => (
                    <div key={service} className="flex items-center space-x-2">
                      <Checkbox
                        id={service}
                        checked={formData.servicesOffered.includes(service)}
                        onCheckedChange={() => handleMultiSelect('servicesOffered', service)}
                      />
                      <Label htmlFor={service} className="text-sm cursor-pointer">{service}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        }
        return null;

      case 2:
        if (role === 'factory') {
          const certs = ['ISO 9001', 'ISO 14001', 'BSCI', 'SEDEX', 'SA8000', 'WRAP'];
          return (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Certifications</Label>
                <div className="grid grid-cols-2 gap-2">
                  {certs.map((cert) => (
                    <div key={cert} className="flex items-center space-x-2">
                      <Checkbox
                        id={cert}
                        checked={formData.certifications.includes(cert)}
                        onCheckedChange={() => handleMultiSelect('certifications', cert)}
                      />
                      <Label htmlFor={cert} className="text-sm cursor-pointer">{cert}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-2 pt-4">
                <Checkbox
                  id="verificationDocs"
                  checked={formData.verificationDocs}
                  onCheckedChange={(checked) => handleInputChange('verificationDocs', checked as boolean)}
                />
                <Label htmlFor="verificationDocs" className="text-sm cursor-pointer">
                  I will provide verification documents for review
                </Label>
              </div>
            </div>
          );
        }

        return (
          <div className="space-y-4">
            <div className="bg-muted/50 rounded-lg p-4 space-y-4">
              <h3 className="font-medium flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Verification Requirements
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Business registration documents</li>
                <li>• Tax registration certificate</li>
                <li>• Company logo and branding materials</li>
                <li>• Previous licensing/partnership references (if any)</li>
              </ul>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="agreeToTerms"
                checked={formData.agreeToTerms}
                onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked as boolean)}
              />
              <Label htmlFor="agreeToTerms" className="text-sm cursor-pointer">
                I agree to the Terms of Service and confirm that all information provided is accurate
              </Label>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center space-y-6 py-8">
            <div className={`mx-auto h-20 w-20 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center`}>
              <CheckCircle2 className="h-10 w-10 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">You're All Set!</h3>
              <p className="text-muted-foreground mt-2">
                Your {role.replace('_', ' ')} profile is ready. Click complete to access your dashboard.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-yellow-500" />
              <span className="text-sm font-medium">You've earned 100 IGL tokens for completing onboarding!</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center pb-2">
          <div className={`mx-auto h-16 w-16 rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center mb-4`}>
            <RoleIcon className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl">{config.title}</CardTitle>
          <CardDescription>{config.description}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Step {currentStep + 1} of {config.steps.length}</span>
              <span className="font-medium">{config.steps[currentStep]}</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between">
              {config.steps.map((step, index) => (
                <Badge 
                  key={step} 
                  variant={index <= currentStep ? 'default' : 'outline'}
                  className="text-xs"
                >
                  {step}
                </Badge>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="min-h-[300px]">
            {renderStepContent()}
          </div>

          {/* Navigation */}
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>

            {currentStep === config.steps.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`bg-gradient-to-r ${config.color} text-white`}
              >
                {isSubmitting ? 'Saving...' : 'Complete Setup'}
                <CheckCircle2 className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
