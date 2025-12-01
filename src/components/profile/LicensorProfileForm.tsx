import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Building2, Globe } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { licensorProfileSchema, type LicensorProfileFormData } from '@/lib/validations/profileSchemas';

export const LicensorProfileForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<LicensorProfileFormData>({
    company_name: '',
    company_website: '',
    company_description: '',
    portfolio_description: '',
    tax_id: '',
    address: '',
    city: '',
    country: '',
  });

  const validateForm = (): boolean => {
    const result = licensorProfileSchema.safeParse(formData);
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
      const { error } = await supabase
        .from('licensor_profiles')
        .insert({
          user_id: user?.id,
          company_name: formData.company_name.trim(),
          company_website: formData.company_website?.trim() || null,
          company_description: formData.company_description?.trim() || null,
          portfolio_description: formData.portfolio_description?.trim() || null,
          tax_id: formData.tax_id?.trim() || null,
          address: formData.address?.trim() || null,
          city: formData.city?.trim() || null,
          country: formData.country?.trim() || null,
        });

      if (error) throw error;

      toast({
        title: 'Profile Created',
        description: 'Your licensor profile has been set up successfully!',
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

  const handleChange = (field: keyof LicensorProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Building2 className="h-6 w-6" />
          <span>Licensor Profile Setup</span>
        </CardTitle>
        <CardDescription>
          Complete your licensor profile to start licensing your intellectual property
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
            <Label htmlFor="company_description">Company Description</Label>
            <Textarea
              id="company_description"
              placeholder="Tell us about your company..."
              value={formData.company_description}
              onChange={(e) => handleChange('company_description', e.target.value)}
              className={errors.company_description ? 'border-destructive' : ''}
              rows={3}
              maxLength={2000}
            />
            <p className="text-xs text-muted-foreground">Max 2000 characters</p>
            {errors.company_description && (
              <p className="text-sm text-destructive">{errors.company_description}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="portfolio_description">IP Portfolio Description</Label>
            <Textarea
              id="portfolio_description"
              placeholder="Describe your intellectual property portfolio..."
              value={formData.portfolio_description}
              onChange={(e) => handleChange('portfolio_description', e.target.value)}
              className={errors.portfolio_description ? 'border-destructive' : ''}
              rows={3}
              maxLength={2000}
            />
            <p className="text-xs text-muted-foreground">Max 2000 characters</p>
            {errors.portfolio_description && (
              <p className="text-sm text-destructive">{errors.portfolio_description}</p>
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
