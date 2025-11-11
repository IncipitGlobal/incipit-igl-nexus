import React, { createContext, useState, useContext, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { useMultiRoleAuth } from './MultiRoleAuthContext';
import { supabase } from '@/integrations/supabase/client';

type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  iglBalance: number;
  isNewUser?: boolean;
};

type UserContextType = {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  login: (userData: User) => void;
  logout: () => void;
  updateIglBalance: (newBalance: number) => void;
};

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const { user: authUser, profile } = useMultiRoleAuth();

  // Sync with auth context and fetch wallet from database
  useEffect(() => {
    if (authUser && profile) {
      const fetchWallet = async () => {
        const { data: wallet, error } = await supabase
          .from('wallets')
          .select('balance')
          .eq('user_id', authUser.id)
          .maybeSingle();

        if (error) {
          console.error('Error fetching wallet:', error);
        }

        const iglUser: User = {
          id: authUser.id,
          name: profile.first_name && profile.last_name 
            ? `${profile.first_name} ${profile.last_name}`
            : profile.email,
          email: profile.email,
          avatar: profile.avatar_url,
          iglBalance: wallet?.balance || 0,
        };
        
        // Check if this is a new user (no existing wallet data means welcome modal should show)
        if (wallet && !sessionStorage.getItem(`welcomed_${authUser.id}`)) {
          iglUser.isNewUser = true;
          sessionStorage.setItem(`welcomed_${authUser.id}`, 'true');
        }
        
        setUser(iglUser);
      };

      fetchWallet();
    } else {
      setUser(null);
    }
  }, [authUser, profile]);

  const login = (userData: User) => {
    // This method is kept for compatibility but auth is handled by AuthContext
    setUser(userData);
  };

  const logout = () => {
    // This method is kept for compatibility but auth is handled by AuthContext
    setUser(null);
  };

  const updateIglBalance = async (newBalance: number) => {
    if (user && authUser) {
      try {
        const { error } = await supabase
          .from('wallets')
          .update({ balance: newBalance })
          .eq('user_id', authUser.id);

        if (error) {
          console.error('Error updating wallet:', error);
          toast({
            title: "Error",
            description: "Failed to update wallet balance",
            variant: "destructive"
          });
          return;
        }

        const updatedUser = { ...user, iglBalance: newBalance };
        setUser(updatedUser);
      } catch (error) {
        console.error('Error updating wallet:', error);
      }
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, login, logout, updateIglBalance }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};

// Keep demo functions for backward compatibility
export const useDemoLogin = () => {
  const { login } = useUser();
  return () => {
    // No longer functional - redirect to auth
    window.location.href = '/auth';
  };
};

export const useDemoLogout = () => {
  const { logout } = useUser();
  return logout;
};
