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

export const FactoryProfileForm: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { user } = useMultiRoleAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const capabilitiesArray = formData.manufacturing_capabilities
        .split(',')
        .map(c => c.trim())
        .filter(c => c);
      
      const certificationsArray = formData.certifications
        .split(',')
        .map(c => c.trim())
        .filter(c => c);

      const { error } = await supabase
        .from('factory_profiles')
        .insert({
          user_id: user?.id,
          factory_name: formData.factory_name,
          factory_website: formData.factory_website,
          production_capacity: formData.production_capacity,
          manufacturing_capabilities: capabilitiesArray,
          certifications: certificationsArray,
          tax_id: formData.tax_id,
          address: formData.address,
          city: formData.city,
          country: formData.country,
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
              onChange={(e) => setFormData({ ...formData, factory_name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="factory_website">Factory Website</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="factory_website"
                type="url"
                className="pl-10"
                placeholder="https://example.com"
                value={formData.factory_website}
                onChange={(e) => setFormData({ ...formData, factory_website: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="production_capacity">Production Capacity</Label>
            <div className="relative">
              <Package className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="production_capacity"
                className="pl-10"
                placeholder="e.g., 10,000 units/month"
                value={formData.production_capacity}
                onChange={(e) => setFormData({ ...formData, production_capacity: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="manufacturing_capabilities">Manufacturing Capabilities</Label>
            <Textarea
              id="manufacturing_capabilities"
              placeholder="Enter capabilities separated by commas (e.g., Injection Molding, CNC Machining, Assembly)"
              value={formData.manufacturing_capabilities}
              onChange={(e) => setFormData({ ...formData, manufacturing_capabilities: e.target.value })}
              rows={3}
            />
            <p className="text-xs text-muted-foreground">Separate multiple capabilities with commas</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="certifications">Certifications</Label>
            <div className="relative">
              <Award className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="certifications"
                className="pl-10"
                placeholder="Enter certifications separated by commas (e.g., ISO 9001, ISO 14001)"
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
