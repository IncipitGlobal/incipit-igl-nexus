import React, { useEffect } from 'react';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { useNavigate } from 'react-router-dom';

type AppRole = 'admin' | 'licensor' | 'licensee' | 'service_provider' | 'factory' | 'consumer' | 'professional';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireRole?: AppRole;
  requireAnyRole?: AppRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireRole,
  requireAnyRole
}) => {
  const { user, loading, hasRole, hasAnyRole } = useMultiRoleAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/auth');
        return;
      }
      
      if (requireRole && !hasRole(requireRole)) {
        navigate('/dashboard');
        return;
      }

      if (requireAnyRole && !hasAnyRole(requireAnyRole)) {
        navigate('/dashboard');
        return;
      }
    }
  }, [user, loading, navigate, requireRole, requireAnyRole, hasRole, hasAnyRole]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading your session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (requireRole && !hasRole(requireRole)) {
    return null;
  }

  if (requireAnyRole && !hasAnyRole(requireAnyRole)) {
    return null;
  }

  return <>{children}</>;
};
