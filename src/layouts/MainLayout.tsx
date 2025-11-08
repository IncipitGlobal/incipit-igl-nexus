import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import WelcomeIGLModal from '@/components/wallet/WelcomeIGLModal';
import { useUser } from '@/contexts/UserContext';

const MainLayout: React.FC = () => {
  const { user, setUser } = useUser();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  useEffect(() => {
    if (user?.isNewUser) {
      setShowWelcomeModal(true);
      // Clear the new user flag
      const updatedUser = { ...user, isNewUser: false };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
  }, [user?.isNewUser]);

  return (
    <>
      <Outlet />
      <WelcomeIGLModal 
        isOpen={showWelcomeModal} 
        onClose={() => setShowWelcomeModal(false)} 
      />
    </>
  );
};

export default MainLayout;
