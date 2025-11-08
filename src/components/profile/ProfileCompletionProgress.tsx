import React, { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Circle } from 'lucide-react';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useTranslation } from 'react-i18next';

interface ProfileField {
  name: string;
  completed: boolean;
}

const ProfileCompletionProgress: React.FC = () => {
  const { user, activeRole } = useMultiRoleAuth();
  const { t } = useTranslation();
  const [fields, setFields] = useState<ProfileField[]>([]);
  const [completionPercentage, setCompletionPercentage] = useState(0);

  useEffect(() => {
    if (!user || !activeRole) return;

    const fetchProfileData = async () => {
      let profileFields: ProfileField[] = [];
      
      // Fetch base profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      // Common fields
      profileFields.push(
        { name: 'First Name', completed: !!profile?.first_name },
        { name: 'Last Name', completed: !!profile?.last_name },
        { name: 'Phone', completed: !!profile?.phone }
      );

      // Role-specific fields
      if (activeRole === 'licensor') {
        const { data: licensorProfile } = await supabase
          .from('licensor_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        profileFields.push(
          { name: 'Company Name', completed: !!licensorProfile?.company_name },
          { name: 'Company Website', completed: !!licensorProfile?.company_website },
          { name: 'Tax ID', completed: !!licensorProfile?.tax_id },
          { name: 'Address', completed: !!licensorProfile?.address }
        );
      } else if (activeRole === 'licensee') {
        const { data: licenseeProfile } = await supabase
          .from('licensee_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        profileFields.push(
          { name: 'Company Name', completed: !!licenseeProfile?.company_name },
          { name: 'Industry', completed: !!licenseeProfile?.industry },
          { name: 'Business Type', completed: !!licenseeProfile?.business_type },
          { name: 'Tax ID', completed: !!licenseeProfile?.tax_id }
        );
      } else if (activeRole === 'service_provider') {
        const { data: serviceProfile } = await supabase
          .from('service_provider_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        profileFields.push(
          { name: 'Company Name', completed: !!serviceProfile?.company_name },
          { name: 'Specialization', completed: !!serviceProfile?.specialization },
          { name: 'Services Offered', completed: !!serviceProfile?.services_offered?.length },
          { name: 'Certifications', completed: !!serviceProfile?.certifications?.length }
        );
      } else if (activeRole === 'factory') {
        const { data: factoryProfile } = await supabase
          .from('factory_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        profileFields.push(
          { name: 'Factory Name', completed: !!factoryProfile?.factory_name },
          { name: 'Production Capacity', completed: !!factoryProfile?.production_capacity },
          { name: 'Manufacturing Capabilities', completed: !!factoryProfile?.manufacturing_capabilities?.length },
          { name: 'Certifications', completed: !!factoryProfile?.certifications?.length }
        );
      }

      setFields(profileFields);
      const completed = profileFields.filter(f => f.completed).length;
      setCompletionPercentage(Math.round((completed / profileFields.length) * 100));
    };

    fetchProfileData();
  }, [user, activeRole]);

  if (!user || !activeRole || activeRole === 'consumer' || activeRole === 'professional') {
    return null;
  }

  return (
    <Card className="p-6 mb-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Profile Completion</h3>
          <span className="text-2xl font-bold text-primary">{completionPercentage}%</span>
        </div>
        
        <Progress value={completionPercentage} className="h-3" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
          {fields.map((field, index) => (
            <div key={index} className="flex items-center gap-2">
              {field.completed ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground" />
              )}
              <span className={field.completed ? 'text-foreground' : 'text-muted-foreground'}>
                {field.name}
              </span>
            </div>
          ))}
        </div>
        
        {completionPercentage < 100 && (
          <p className="text-sm text-muted-foreground mt-2">
            Complete your profile to unlock all features and improve your visibility.
          </p>
        )}
      </div>
    </Card>
  );
};

export default ProfileCompletionProgress;
