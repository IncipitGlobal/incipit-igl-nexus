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

export const ServiceProviderProfileForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const servicesArray = formData.services_offered
        .split(',')
        .map(s => s.trim())
        .filter(s => s);
      
      const certificationsArray = formData.certifications
        .split(',')
        .map(c => c.trim())
        .filter(c => c);

      const { error } = await supabase
        .from('service_provider_profiles')
        .insert({
          user_id: user?.id,
          company_name: formData.company_name,
          company_website: formData.company_website,
          specialization: formData.specialization,
          services_offered: servicesArray,
          certifications: certificationsArray,
          tax_id: formData.tax_id,
          address: formData.address,
          city: formData.city,
          country: formData.country,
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
              onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company_website">Company Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="company_website"
                type="url"
                className="pl-10"
                placeholder="https://example.com"
                value={formData.company_website}
                onChange={(e) => setFormData({ ...formData, company_website: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialization">Specialization</Label>
            <Input
              id="specialization"
              placeholder="e.g., IP Law, Patent Filing, Trademark Registration"
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="services_offered">Services Offered</Label>
            <Textarea
              id="services_offered"
              placeholder="Enter services separated by commas (e.g., Legal Consultation, Patent Filing, IP Valuation)"
              value={formData.services_offered}
              onChange={(e) => setFormData({ ...formData, services_offered: e.target.value })}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">Separate multiple services with commas</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <div className="relative">
              <Award className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="certifications"
                className="pl-10"
                placeholder="Enter certifications separated by commas"
                value={formData.certifications}
                onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                rows={2}
              />
            </div>
            <p className="text-xs text-muted-foreground">Separate multiple certifications with commas</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tax_id">Tax ID / VAT Number</Label>
              <Input
                id="tax_id"
                value={formData.tax_id}
                onChange={(e) => setFormData({ ...formData, tax_id: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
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
