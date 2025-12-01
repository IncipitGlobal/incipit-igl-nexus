import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShoppingBag, Globe } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { licenseeProfileSchema, type LicenseeProfileFormData } from '@/lib/validations/profileSchemas';

export const LicenseeProfileForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<LicenseeProfileFormData>({
    company_name: '',
    company_website: '',
    business_type: '',
    industry: '',
    tax_id: '',
    address: '',
    city: '',
    country: '',
  });

  const validateForm = (): boolean => {
    const result = licenseeProfileSchema.safeParse(formData);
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
        .from('licensee_profiles')
        .insert({
          user_id: user?.id,
          company_name: formData.company_name.trim(),
          company_website: formData.company_website?.trim() || null,
          business_type: formData.business_type || null,
          industry: formData.industry?.trim() || null,
          tax_id: formData.tax_id?.trim() || null,
          address: formData.address?.trim() || null,
          city: formData.city?.trim() || null,
          country: formData.country?.trim() || null,
        });

      if (error) throw error;

      toast({
        title: 'Profile Created',
        description: 'Your licensee profile has been set up successfully!',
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

  const handleChange = (field: keyof LicenseeProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ShoppingBag className="h-6 w-6" />
          <span>Licensee Profile Setup</span>
        </CardTitle>
        <CardDescription>
          Complete your licensee profile to start licensing intellectual property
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="business_type">Business Type</Label>
              <Select 
                value={formData.business_type}
                onValueChange={(value) => handleChange('business_type', value)}
              >
                <SelectTrigger className={errors.business_type ? 'border-destructive' : ''}>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manufacturer">Manufacturer</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                  <SelectItem value="retailer">Retailer</SelectItem>
                  <SelectItem value="publisher">Publisher</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.business_type && (
                <p className="text-sm text-destructive">{errors.business_type}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Input
                id="industry"
                placeholder="e.g., Entertainment, Consumer Goods"
                value={formData.industry}
                onChange={(e) => handleChange('industry', e.target.value)}
                className={errors.industry ? 'border-destructive' : ''}
                maxLength={100}
              />
              {errors.industry && (
                <p className="text-sm text-destructive">{errors.industry}</p>
              )}
            </div>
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
