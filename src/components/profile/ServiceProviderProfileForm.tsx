import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Briefcase, Globe, Award } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { serviceProviderProfileSchema, parseCommaSeparated, type ServiceProviderProfileFormData } from '@/lib/validations/profileSchemas';

export const ServiceProviderProfileForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<ServiceProviderProfileFormData>({
    company_name: '',
    company_website: '',
    specialization: '',
    services_offered: '',
    certifications: '',
    tax_id: '',
    address: '',
    city: '',
    country: '',
  });

  const validateForm = (): boolean => {
    const result = serviceProviderProfileSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        const path = err.path.join('.');
        if (!newErrors[path]) {
          newErrors[path] = err.message;
        }
      });
      setErrors(newErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: 'Validation Error',
        description: 'Please fix the errors in the form',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      const servicesArray = parseCommaSeparated(formData.services_offered || '');
      const certificationsArray = parseCommaSeparated(formData.certifications || '');

      const { error } = await supabase
        .from('service_provider_profiles')
        .insert({
          user_id: user?.id,
          company_name: formData.company_name.trim(),
          company_website: formData.company_website?.trim() || null,
          specialization: formData.specialization?.trim() || null,
          services_offered: servicesArray.length > 0 ? servicesArray : null,
          certifications: certificationsArray.length > 0 ? certificationsArray : null,
          tax_id: formData.tax_id?.trim() || null,
          address: formData.address?.trim() || null,
          city: formData.city?.trim() || null,
          country: formData.country?.trim() || null,
        });

      if (error) throw error;

      toast({
        title: 'Profile Created',
        description: 'Your service provider profile has been set up successfully!',
      });
      
      onComplete();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof ServiceProviderProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Briefcase className="h-6 w-6" />
          <span>Service Provider Profile Setup</span>
        </CardTitle>
        <CardDescription>
          Complete your profile to offer IP-related services
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company_name">Company Name *</Label>
            <Input
              id="company_name"
              value={formData.company_name}
              onChange={(e) => handleChange('company_name', e.target.value)}
              className={errors.company_name ? 'border-destructive' : ''}
              maxLength={200}
            />
            {errors.company_name && (
              <p className="text-sm text-destructive">{errors.company_name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="company_website">Company Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="company_website"
                type="url"
                className={`pl-10 ${errors.company_website ? 'border-destructive' : ''}`}
                placeholder="https://example.com"
                value={formData.company_website}
                onChange={(e) => handleChange('company_website', e.target.value)}
                maxLength={255}
              />
            </div>
            {errors.company_website && (
              <p className="text-sm text-destructive">{errors.company_website}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialization">Specialization</Label>
            <Input
              id="specialization"
              placeholder="e.g., IP Law, Patent Filing, Trademark Registration"
              value={formData.specialization}
              onChange={(e) => handleChange('specialization', e.target.value)}
              className={errors.specialization ? 'border-destructive' : ''}
              maxLength={200}
            />
            {errors.specialization && (
              <p className="text-sm text-destructive">{errors.specialization}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="services_offered">Services Offered</Label>
            <Textarea
              id="services_offered"
              placeholder="Enter services separated by commas (e.g., Legal Consultation, Patent Filing, IP Valuation)"
              value={formData.services_offered}
              onChange={(e) => handleChange('services_offered', e.target.value)}
              className={errors.services_offered ? 'border-destructive' : ''}
              rows={3}
              maxLength={1000}
            />
            <p className="text-xs text-muted-foreground">Separate multiple services with commas (max 1000 characters)</p>
            {errors.services_offered && (
              <p className="text-sm text-destructive">{errors.services_offered}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <div className="relative">
              <Award className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="certifications"
                className={`pl-10 ${errors.certifications ? 'border-destructive' : ''}`}
                placeholder="Enter certifications separated by commas"
                value={formData.certifications}
                onChange={(e) => handleChange('certifications', e.target.value)}
                rows={2}
                maxLength={1000}
              />
            </div>
            <p className="text-xs text-muted-foreground">Separate multiple certifications with commas</p>
            {errors.certifications && (
              <p className="text-sm text-destructive">{errors.certifications}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tax_id">Tax ID / VAT Number</Label>
              <Input
                id="tax_id"
                value={formData.tax_id}
                onChange={(e) => handleChange('tax_id', e.target.value)}
                className={errors.tax_id ? 'border-destructive' : ''}
                maxLength={50}
              />
              {errors.tax_id && (
                <p className="text-sm text-destructive">{errors.tax_id}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => handleChange('country', e.target.value)}
                className={errors.country ? 'border-destructive' : ''}
                maxLength={100}
              />
              {errors.country && (
                <p className="text-sm text-destructive">{errors.country}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleChange('city', e.target.value)}
                className={errors.city ? 'border-destructive' : ''}
                maxLength={100}
              />
              {errors.city && (
                <p className="text-sm text-destructive">{errors.city}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className={errors.address ? 'border-destructive' : ''}
                maxLength={500}
              />
              {errors.address && (
                <p className="text-sm text-destructive">{errors.address}</p>
              )}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Creating Profile...' : 'Complete Profile Setup'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
