import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Factory, Globe, Award, Package } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { factoryProfileSchema, parseCommaSeparated, type FactoryProfileFormData } from '@/lib/validations/profileSchemas';

export const FactoryProfileForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<FactoryProfileFormData>({
    factory_name: '',
    factory_website: '',
    production_capacity: '',
    manufacturing_capabilities: '',
    certifications: '',
    tax_id: '',
    address: '',
    city: '',
    country: '',
  });

  const validateForm = (): boolean => {
    const result = factoryProfileSchema.safeParse(formData);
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
      const capabilitiesArray = parseCommaSeparated(formData.manufacturing_capabilities || '');
      const certificationsArray = parseCommaSeparated(formData.certifications || '');

      const { error } = await supabase
        .from('factory_profiles')
        .insert({
          user_id: user?.id,
          factory_name: formData.factory_name.trim(),
          factory_website: formData.factory_website?.trim() || null,
          production_capacity: formData.production_capacity?.trim() || null,
          manufacturing_capabilities: capabilitiesArray.length > 0 ? capabilitiesArray : null,
          certifications: certificationsArray.length > 0 ? certificationsArray : null,
          tax_id: formData.tax_id?.trim() || null,
          address: formData.address?.trim() || null,
          city: formData.city?.trim() || null,
          country: formData.country?.trim() || null,
        });

      if (error) throw error;

      toast({
        title: 'Profile Created',
        description: 'Your factory profile has been set up successfully!',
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

  const handleChange = (field: keyof FactoryProfileFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Factory className="h-6 w-6" />
          <span>Factory Profile Setup</span>
        </CardTitle>
        <CardDescription>
          Complete your factory profile to connect with licensors
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="factory_name">Factory Name *</Label>
            <Input
              id="factory_name"
              value={formData.factory_name}
              onChange={(e) => handleChange('factory_name', e.target.value)}
              className={errors.factory_name ? 'border-destructive' : ''}
              maxLength={200}
            />
            {errors.factory_name && (
              <p className="text-sm text-destructive">{errors.factory_name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="factory_website">Factory Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="factory_website"
                type="url"
                className={`pl-10 ${errors.factory_website ? 'border-destructive' : ''}`}
                placeholder="https://example.com"
                value={formData.factory_website}
                onChange={(e) => handleChange('factory_website', e.target.value)}
                maxLength={255}
              />
            </div>
            {errors.factory_website && (
              <p className="text-sm text-destructive">{errors.factory_website}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="production_capacity">Production Capacity</Label>
            <div className="relative">
              <Package className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="production_capacity"
                className={`pl-10 ${errors.production_capacity ? 'border-destructive' : ''}`}
                placeholder="e.g., 10,000 units/month"
                value={formData.production_capacity}
                onChange={(e) => handleChange('production_capacity', e.target.value)}
                maxLength={200}
              />
            </div>
            {errors.production_capacity && (
              <p className="text-sm text-destructive">{errors.production_capacity}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="manufacturing_capabilities">Manufacturing Capabilities</Label>
            <Textarea
              id="manufacturing_capabilities"
              placeholder="Enter capabilities separated by commas (e.g., Injection Molding, CNC Machining, Assembly)"
              value={formData.manufacturing_capabilities}
              onChange={(e) => handleChange('manufacturing_capabilities', e.target.value)}
              className={errors.manufacturing_capabilities ? 'border-destructive' : ''}
              rows={3}
              maxLength={1000}
            />
            <p className="text-xs text-muted-foreground">Separate multiple capabilities with commas (max 1000 characters)</p>
            {errors.manufacturing_capabilities && (
              <p className="text-sm text-destructive">{errors.manufacturing_capabilities}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <div className="relative">
              <Award className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="certifications"
                className={`pl-10 ${errors.certifications ? 'border-destructive' : ''}`}
                placeholder="Enter certifications separated by commas (e.g., ISO 9001, ISO 14001)"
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
