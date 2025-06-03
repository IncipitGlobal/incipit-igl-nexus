
import React from 'react';
import { useLocation } from 'react-router-dom';
import IPRegistryContent from '@/components/registry/IPRegistryContent';

const GlobalIPRegistry: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  
  return (
    <div className={isDashboard ? 'dashboard-layout' : 'public-layout'}>
      <IPRegistryContent isDashboard={isDashboard} />
    </div>
  );
};

export default GlobalIPRegistry;
