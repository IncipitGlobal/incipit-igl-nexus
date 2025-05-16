
import React, { createContext, useState, useContext, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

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

const defaultUser: User = {
  id: "user-123",
  name: "Demo User",
  email: "demo@incipit.global",
  avatar: "/placeholder.svg",
  iglBalance: 1000,
};

const UserContext = createContext<UserContextType | null>(null);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      
      // If user was marked as new but page refreshed, still show welcome message
      if (parsedUser.isNewUser) {
        setTimeout(() => {
          toast({
            title: "🎉 Welcome back!",
            description: "You have " + parsedUser.iglBalance.toLocaleString() + " IGL in your wallet.",
          });
          
          // Remove isNewUser flag after showing toast
          const updatedUser = {...parsedUser, isNewUser: false};
          setUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }, 500);
      }
    }
  }, []);

  const login = (userData: User) => {
    const isNew = userData.isNewUser ?? !user;
    const newUser = {...userData, isNewUser: isNew};
    
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    
    if (isNew) {
      toast({
        title: "🎉 Welcome!",
        description: "You've received 1,000 free IGL to get started.",
      });
    }
  };

  const logout = () => {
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

// Demo login/logout functions for development
export const useDemoLogin = () => {
  const { login } = useUser();
  return () => login({...defaultUser, isNewUser: true});
};

export const useDemoLogout = () => {
  const { logout } = useUser();
  return logout;
};
