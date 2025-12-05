import React, { useEffect } from 'react';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthForm } from '@/components/auth/AuthForm';

const Auth: React.FC = () => {
  const { user, loading } = useMultiRoleAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get initial mode from navigation state
  const initialMode = (location.state as { mode?: 'signin' | 'signup' })?.mode || 'signin';

  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <AuthForm initialMode={initialMode} />;
};

export default Auth;
