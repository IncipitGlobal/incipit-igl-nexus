import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { User, Session } from '@supabase/supabase-js';

export type AppRole = 'admin' | 'licensor' | 'licensee' | 'service_provider' | 'factory' | 'consumer' | 'professional';

interface UserProfile {
  id: string;
  email: string | null;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  language: string | null;
  created_at: string;
  updated_at: string;
}

interface MultiRoleAuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  roles: AppRole[];
  activeRole: AppRole | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: {
    first_name?: string;
    last_name?: string;
    role: AppRole;
  }) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  switchRole: (role: AppRole) => void;
  hasRole: (role: AppRole) => boolean;
  hasAnyRole: (checkRoles: AppRole[]) => boolean;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: any }>;
}

const MultiRoleAuthContext = createContext<MultiRoleAuthContextType | null>(null);

export const MultiRoleAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [activeRole, setActiveRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
        return;
      }

      if (data) {
        setProfile(data);
      }
    } catch (error) {
      console.error('Profile fetch error:', error);
    }
  };

  const fetchRoles = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId);

      if (error) {
        console.error('Error fetching roles:', error);
        return;
      }

      if (data) {
        const userRoles = data.map(r => r.role as AppRole);
        setRoles(userRoles);
        
        // Set active role from localStorage or default to first role
        if (userRoles.length > 0) {
          const storedRole = localStorage.getItem('activeRole') as AppRole | null;
          if (storedRole && userRoles.includes(storedRole)) {
            setActiveRole(storedRole);
          } else {
            setActiveRole(userRoles[0]);
          }
        }
      }
    } catch (error) {
      console.error('Roles fetch error:', error);
    }
  };

  useEffect(() => {
    let mounted = true;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!mounted) return;

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          setTimeout(() => {
            if (mounted) {
              fetchProfile(session.user.id).catch(console.error);
              fetchRoles(session.user.id).catch(console.error);
            }
          }, 100);
        } else {
          setProfile(null);
          setRoles([]);
        }
      }
    );

    const initializeAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (!mounted) return;

        if (error) {
          console.log('Session error:', error.message);
        }

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          await Promise.all([
            fetchProfile(session.user.id).catch(console.error),
            fetchRoles(session.user.id).catch(console.error)
          ]);
        }
      } catch (error) {
        console.log('Auth initialization error:', error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, userData: {
    first_name?: string;
    last_name?: string;
    role: AppRole;
  }) => {
    try {
      const redirectUrl = `${window.location.origin}/`;

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            first_name: userData.first_name,
            last_name: userData.last_name,
          }
        }
      });

      if (error) return { error };

      // Add user role
      if (data.user) {
        const { error: roleError } = await supabase
          .from('user_roles')
          .insert({
            user_id: data.user.id,
            role: userData.role
          });

        if (roleError) {
          console.error('Error adding role:', roleError);
        }
      }

      return { error: null };
    } catch (error: any) {
      return { error: error.message };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      return { error };
    } catch (error: any) {
      return { error: error.message };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setRoles([]);
    setActiveRole(null);
    localStorage.removeItem('activeRole');
  };

  const switchRole = (role: AppRole) => {
    if (roles.includes(role)) {
      setActiveRole(role);
      localStorage.setItem('activeRole', role);
    }
  };

  const hasRole = (role: AppRole): boolean => {
    return roles.includes(role);
  };

  const hasAnyRole = (checkRoles: AppRole[]): boolean => {
    return checkRoles.some(role => roles.includes(role));
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      if (!user) throw new Error('No user logged in');

      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id);

      if (error) throw error;

      await fetchProfile(user.id).catch(console.error);

      return { error: null };
    } catch (error: any) {
      return { error: error.message };
    }
  };

  return (
    <MultiRoleAuthContext.Provider value={{
      user,
      session,
      profile,
      roles,
      activeRole,
      loading,
      signUp,
      signIn,
      signOut,
      switchRole,
      hasRole,
      hasAnyRole,
      updateProfile
    }}>
      {children}
    </MultiRoleAuthContext.Provider>
  );
};

export const useMultiRoleAuth = () => {
  const context = useContext(MultiRoleAuthContext);
  if (!context) {
    throw new Error('useMultiRoleAuth must be used within MultiRoleAuthProvider');
  }
  return context;
};
