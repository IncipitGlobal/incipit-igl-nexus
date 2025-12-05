import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/auth', { state: { mode } });
  };

  return (
    <Button
      variant={variant}
      onClick={handleClick}
      className={className}
    >
      {children}
    </Button>
  );
};
