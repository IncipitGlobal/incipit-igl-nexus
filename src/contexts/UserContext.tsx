import React, { createContext, useState, useContext, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { useMultiRoleAuth } from './MultiRoleAuthContext';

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

  // Sync with auth context and create IGL user profile
  useEffect(() => {
    if (authUser && profile) {
      const iglUser: User = {
        id: authUser.id,
        name: profile.first_name && profile.last_name 
          ? `${profile.first_name} ${profile.last_name}`
          : profile.email,
        email: profile.email,
        avatar: profile.avatar_url,
        iglBalance: 1000, // Default starting balance
      };
      
      // Check localStorage for existing balance
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser.id === iglUser.id) {
          iglUser.iglBalance = parsedUser.iglBalance;
        }
      } else {
        // New user - mark as new to show welcome modal
        iglUser.isNewUser = true;
      }
      
      setUser(iglUser);
      localStorage.setItem("user", JSON.stringify(iglUser));
    } else {
      setUser(null);
      localStorage.removeItem("user");
    }
  }, [authUser, profile]);

  const login = (userData: User) => {
    // This method is kept for compatibility but auth is handled by AuthContext
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    // This method is kept for compatibility but auth is handled by AuthContext
    setUser(null);
    localStorage.removeItem("user");
  };

  const updateIglBalance = (newBalance: number) => {
    if (user) {
      const updatedUser = { ...user, iglBalance: newBalance };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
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
