
import React, { createContext, useState, useContext, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

type UserProfile = {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  website?: string;
  user_role: 'professional' | 'consumer' | 'admin';
  created_at: string;
  updated_at: string;
};

type LocalUser = {
  id: string;
  email: string;
};

type LocalSession = {
  user: LocalUser;
  access_token: string;
};

type LocalAuthContextType = {
  user: LocalUser | null;
  session: LocalSession | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: { first_name?: string; last_name?: string; user_role: 'professional' | 'consumer'; website?: string }) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: any }>;
};

const LocalAuthContext = createContext<LocalAuthContextType | null>(null);

export const LocalAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [session, setSession] = useState<LocalSession | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Load stored auth data on initialization
  useEffect(() => {
    // Create default admin user if it doesn't exist
    const existingUsers = JSON.parse(localStorage.getItem('local_auth_users') || '[]');
    if (!existingUsers.find((u: any) => u.email === 'admin@igl.com')) {
      const adminUser = {
        id: 'admin_001',
        email: 'admin@igl.com',
        password: 'admin123',
      };
      
      const adminProfile: UserProfile = {
        id: 'admin_001',
        email: 'admin@igl.com',
        first_name: 'Admin',
        last_name: 'User',
        user_role: 'admin',
        website: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      existingUsers.push(adminUser);
      localStorage.setItem('local_auth_users', JSON.stringify(existingUsers));
      localStorage.setItem('admin_profile', JSON.stringify(adminProfile));
    }

    const storedUser = localStorage.getItem('local_auth_user');
    const storedProfile = localStorage.getItem('local_auth_profile');
    
    if (storedUser && storedProfile) {
      const userData = JSON.parse(storedUser);
      const profileData = JSON.parse(storedProfile);
      
      setUser(userData);
      setProfile(profileData);
      setSession({
        user: userData,
        access_token: 'local_token_' + userData.id
      });
    }
    
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, userData: { first_name?: string; last_name?: string; user_role: 'professional' | 'consumer'; website?: string }) => {
    try {
      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem('local_auth_users') || '[]');
      if (existingUsers.find((u: any) => u.email === email)) {
        throw new Error('User already exists');
      }

      const userId = 'user_' + Math.random().toString(36).substring(2, 15);
      const newUser: LocalUser = {
        id: userId,
        email: email
      };

      const newProfile: UserProfile = {
        id: userId,
        email: email,
        first_name: userData.first_name || '',
        last_name: userData.last_name || '',
        user_role: userData.user_role,
        website: userData.website || '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      // Store user credentials
      const userCredentials = { ...newUser, password };
      existingUsers.push(userCredentials);
      localStorage.setItem('local_auth_users', JSON.stringify(existingUsers));

      // Set current session
      setUser(newUser);
      setProfile(newProfile);
      setSession({
        user: newUser,
        access_token: 'local_token_' + userId
      });

      // Store current auth state
      localStorage.setItem('local_auth_user', JSON.stringify(newUser));
      localStorage.setItem('local_auth_profile', JSON.stringify(newProfile));

      toast({
        title: "Account created!",
        description: "You have successfully signed up with local authentication.",
      });
      
      return { error: null };
    } catch (error: any) {
      console.error('Local sign up error:', error);
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const existingUsers = JSON.parse(localStorage.getItem('local_auth_users') || '[]');
      const userCredentials = existingUsers.find((u: any) => u.email === email && u.password === password);
      
      if (!userCredentials) {
        throw new Error('Invalid email or password');
      }

      const userData: LocalUser = {
        id: userCredentials.id,
        email: userCredentials.email
      };

      // Get profile data
      let profileData: UserProfile;
      
      if (userData.email === 'admin@igl.com') {
        // Load admin profile
        const adminProfile = localStorage.getItem('admin_profile');
        profileData = adminProfile ? JSON.parse(adminProfile) : {
          id: userData.id,
          email: userData.email,
          first_name: 'Admin',
          last_name: 'User',
          user_role: 'admin',
          website: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      } else {
        const storedProfile = localStorage.getItem('local_auth_profile');
        profileData = storedProfile ? JSON.parse(storedProfile) : {
          id: userData.id,
          email: userData.email,
          first_name: '',
          last_name: '',
          user_role: 'professional',
          website: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      }

      setUser(userData);
      setProfile(profileData);
      setSession({
        user: userData,
        access_token: 'local_token_' + userData.id
      });

      // Store current auth state
      localStorage.setItem('local_auth_user', JSON.stringify(userData));
      localStorage.setItem('local_auth_profile', JSON.stringify(profileData));

      toast({
        title: "Welcome back!",
        description: "You have successfully signed in with local authentication.",
      });
      
      return { error: null };
    } catch (error: any) {
      console.error('Local sign in error:', error);
      return { error };
    }
  };

  const signOut = async () => {
    try {
      setUser(null);
      setSession(null);
      setProfile(null);
      
      localStorage.removeItem('local_auth_user');
      localStorage.removeItem('local_auth_profile');
      
      toast({
        title: "Signed out",
        description: "You have been successfully signed out.",
      });
    } catch (error) {
      console.error('Local sign out error:', error);
    }
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      if (!user || !profile) throw new Error('No user found');
      
      const updatedProfile = {
        ...profile,
        ...updates,
        updated_at: new Date().toISOString()
      };
      
      setProfile(updatedProfile);
      localStorage.setItem('local_auth_profile', JSON.stringify(updatedProfile));
      
      return { error: null };
    } catch (error: any) {
      console.error('Update profile error:', error);
      return { error };
    }
  };

  return (
    <LocalAuthContext.Provider value={{
      user,
      session,
      profile,
      loading,
      signUp,
      signIn,
      signOut,
      updateProfile
    }}>
      {children}
    </LocalAuthContext.Provider>
  );
};

export const useLocalAuth = () => {
  const context = useContext(LocalAuthContext);
  if (!context) {
    throw new Error("useLocalAuth must be used within a LocalAuthProvider");
  }
  return context;
};
