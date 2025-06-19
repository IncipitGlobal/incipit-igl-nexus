
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AuthModal } from './AuthModal';

interface AuthButtonProps {
  variant?: 'default' | 'outline';
  children: React.ReactNode;
  className?: string;
  mode?: 'signin' | 'signup';
}

export const AuthButton: React.FC<AuthButtonProps> = ({ 
  variant = 'default', 
  children, 
  className = '',
  mode = 'signin'
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Button
        variant={variant}
        onClick={() => setIsModalOpen(true)}
        className={className}
      >
        {children}
      </Button>
      <AuthModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        initialMode={mode}
      />
    </>
  );
};
