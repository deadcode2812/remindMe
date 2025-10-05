import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Profile } from '../types';

interface User {
  id: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Always include a mock admin profile for testing
    const adminProfile = {
      id: 'admin-1',
      email: 'admin@example.com',
      password: 'admin123',
      full_name: 'Admin User',
      role: 'admin',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    let profiles = [];
    const storedProfiles = localStorage.getItem('profiles');
    if (storedProfiles) {
      profiles = JSON.parse(storedProfiles);
    }
    // Add admin if not present
    if (!profiles.some((p: any) => p.email === adminProfile.email)) {
      profiles.push(adminProfile);
      localStorage.setItem('profiles', JSON.stringify(profiles));
    }
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      // Find profile for user
      const userObj = JSON.parse(storedUser);
      const foundProfile = profiles.find((p: any) => p.id === userObj.id);
      if (foundProfile) setProfile(foundProfile);
    }
    setLoading(false);
  }, []);

  // If you need to fetch profile after sign-in, use this function:
  // const fetchProfile = async (userId: string) => {
  //   // Mocked: Use localStorage or static data
  // };

  // const signIn = async (email: string, password: string) => {
  //   const { error } = await supabase.auth.signInWithPassword({
  //     email,
  //     password,
  //   });

  //   if (error) throw error;
  // };

  const signIn = async (email: string, password: string) => {
    // Mock sign-in: search for user in profiles array
    const storedProfiles = localStorage.getItem('profiles');
    if (!storedProfiles) throw new Error('User not found');
    const profiles = JSON.parse(storedProfiles);
    const userObj = profiles.find((p: any) => p.email === email && p.password === password);
    if (!userObj) throw new Error('User not found');
    setUser({ id: userObj.id, email: userObj.email });
    setProfile(userObj);
    localStorage.setItem('user', JSON.stringify({ id: userObj.id, email: userObj.email }));
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    // Mock sign-up: add user to profiles array
    const storedProfiles = localStorage.getItem('profiles');
    let profiles = storedProfiles ? JSON.parse(storedProfiles) : [];
    if (profiles.some((p: any) => p.email === email)) {
      throw new Error('User already exists');
    }
    const uuid = Math.random().toString(36).substring(2, 15); // simple mock uuid
    const newProfile: Profile = {
      id: uuid,
      email,
      password,
      full_name: fullName,
      role: "user" as Profile['role'],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    profiles.push(newProfile);
    localStorage.setItem('profiles', JSON.stringify(profiles));
    setUser({ id: uuid, email });
    setProfile(newProfile);
    localStorage.setItem('user', JSON.stringify({ id: uuid, email }));
  };

  const signOut = async () => {
    setUser(null);
    setProfile(null);
    localStorage.removeItem('user');
    localStorage.removeItem('profile');
  };

  const resetPassword = async (email: string) => {
    // Password reset logic not implemented yet. Email parameter is required for API compatibility.
    throw new Error('Password reset not implemented.');
  };

  const value = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
