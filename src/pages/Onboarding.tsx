import React from 'react';
import { useSearchParams, Navigate } from 'react-router-dom';
import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';

type OnboardingRole = 'licensor' | 'licensee' | 'factory' | 'service_provider';

const Onboarding: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user, loading } = useMultiRoleAuth();
  
  const role = searchParams.get('role') as OnboardingRole | null;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!role || !['licensor', 'licensee', 'factory', 'service_provider'].includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <OnboardingWizard role={role} />;
};

export default Onboarding;
