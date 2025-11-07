import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { LicensorProfileForm } from '@/components/profile/LicensorProfileForm';
import { LicenseeProfileForm } from '@/components/profile/LicenseeProfileForm';
import { ServiceProviderProfileForm } from '@/components/profile/ServiceProviderProfileForm';
import { FactoryProfileForm } from '@/components/profile/FactoryProfileForm';
import { Button } from '@/components/ui/button';

const ProfileSetup: React.FC = () => {
  const { user, roles, loading } = useMultiRoleAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleComplete = () => {
    navigate('/dashboard');
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const renderProfileForm = () => {
    if (roles.includes('licensor')) {
      return <LicensorProfileForm onComplete={handleComplete} />;
    }
    if (roles.includes('licensee')) {
      return <LicenseeProfileForm onComplete={handleComplete} />;
    }
    if (roles.includes('service_provider')) {
      return <ServiceProviderProfileForm onComplete={handleComplete} />;
    }
    if (roles.includes('factory')) {
      return <FactoryProfileForm onComplete={handleComplete} />;
    }
    
    // For consumer and professional roles, no additional profile needed
    return (
      <div className="text-center space-y-4">
        <p className="text-muted-foreground">No additional profile setup required for your role.</p>
        <Button onClick={handleComplete}>Go to Dashboard</Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
          <p className="text-muted-foreground">
            Please provide additional information to get the most out of the platform
          </p>
        </div>

        {renderProfileForm()}

        {!roles.includes('consumer') && !roles.includes('professional') && (
          <div className="text-center mt-4">
            <Button variant="ghost" onClick={handleSkip}>
              Skip for now
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSetup;
