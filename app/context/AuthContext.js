'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    const configured = isSupabaseConfigured();
    setIsConfigured(configured);

    if (configured) {
      // First, check for OAuth token in URL hash (implicit flow)
      handleOAuthHashRedirect();
      
      // Use Supabase Auth
      checkSupabaseSession();
      
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        async (event, session) => {
          console.log('Auth state changed:', event, session?.user?.email);
          if (session?.user) {
            const userData = {
              id: session.user.id,
              email: session.user.email,
              name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || session.user.email?.split('@')[0],
              avatar: session.user.user_metadata?.avatar_url || null,
              phone: session.user.user_metadata?.phone || '',
              provider: session.user.app_metadata?.provider || 'email'
            };
            setUser(userData);
            // Sync to localStorage for consistency
            localStorage.setItem('webru_session', JSON.stringify(userData));
          } else {
            setUser(null);
            localStorage.removeItem('webru_session');
          }
          setLoading(false);
          window.dispatchEvent(new Event('authChange'));
        }
      );

      return () => subscription.unsubscribe();
    } else {
      // Fallback to localStorage auth
      checkLocalSession();
    }
  }, []);

  // Handle OAuth redirect with hash fragment (implicit flow)
  const handleOAuthHashRedirect = async () => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashParams = new URLSearchParams(window.location.hash.substring(1));
      const accessToken = hashParams.get('access_token');
      const refreshToken = hashParams.get('refresh_token');
      
      if (accessToken) {
        console.log('Found access token in URL hash, setting session...');
        try {
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || ''
          });
          
          if (error) {
            console.error('Error setting session from hash:', error);
          } else if (data.session) {
            console.log('Session set successfully from hash');
            // Clear the hash from URL
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        } catch (err) {
          console.error('Error handling OAuth hash:', err);
        }
      }
    }
  };

  const checkSupabaseSession = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const userData = {
          id: session.user.id,
          email: session.user.email,
          name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || session.user.email?.split('@')[0],
          avatar: session.user.user_metadata?.avatar_url || null,
          phone: session.user.user_metadata?.phone || '',
          provider: session.user.app_metadata?.provider || 'email'
        };
        setUser(userData);
        localStorage.setItem('webru_session', JSON.stringify(userData));
      }
    } catch (error) {
      console.error('Error checking session:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkLocalSession = () => {
    try {
      const session = localStorage.getItem('webru_session');
      if (session) {
        setUser(JSON.parse(session));
      }
    } catch (e) {
      console.error('Invalid session');
    } finally {
      setLoading(false);
    }
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    if (isConfigured) {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        }
      });
      if (error) throw error;
      return data;
    } else {
      // Demo mode - simulate Google login
      const demoUser = {
        id: 'google_demo_' + Date.now(),
        email: 'demo@gmail.com',
        name: 'Demo User',
        avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=FF6B6B&color=fff',
        phone: '',
        provider: 'google'
      };
      
      // Save to users list
      const users = JSON.parse(localStorage.getItem('webru_users') || '[]');
      if (!users.find(u => u.email === demoUser.email)) {
        users.push({ ...demoUser, password: 'google_auth' });
        localStorage.setItem('webru_users', JSON.stringify(users));
      }
      
      setUser(demoUser);
      localStorage.setItem('webru_session', JSON.stringify(demoUser));
      window.dispatchEvent(new Event('authChange'));
      return demoUser;
    }
  };

  // Sign in with email/password
  const signInWithEmail = async (email, password) => {
    if (isConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) throw error;
      return data;
    } else {
      // Demo mode - localStorage auth
      const users = JSON.parse(localStorage.getItem('webru_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Email atau password salah');
      }
      
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar || null
      };
      
      setUser(userData);
      localStorage.setItem('webru_session', JSON.stringify(userData));
      window.dispatchEvent(new Event('authChange'));
      return userData;
    }
  };

  // Sign up with email/password
  const signUpWithEmail = async (email, password, name, phone) => {
    if (isConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            phone: phone
          }
        }
      });
      if (error) throw error;
      return data;
    } else {
      // Demo mode - localStorage register
      const users = JSON.parse(localStorage.getItem('webru_users') || '[]');
      
      if (users.find(u => u.email === email)) {
        throw new Error('Email sudah terdaftar');
      }
      
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        phone,
        password,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4ECDC4&color=fff`,
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem('webru_users', JSON.stringify(users));
      
      const userData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        avatar: newUser.avatar
      };
      
      setUser(userData);
      localStorage.setItem('webru_session', JSON.stringify(userData));
      window.dispatchEvent(new Event('authChange'));
      return userData;
    }
  };

  // Sign out
  const signOut = async () => {
    if (isConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem('webru_session');
    window.dispatchEvent(new Event('authChange'));
  };

  // Update profile
  const updateProfile = async (updates) => {
    if (isConfigured) {
      const { data, error } = await supabase.auth.updateUser({
        data: updates
      });
      if (error) throw error;
      
      const updatedUser = {
        ...user,
        ...updates
      };
      setUser(updatedUser);
      localStorage.setItem('webru_session', JSON.stringify(updatedUser));
      return data;
    } else {
      // Demo mode
      const users = JSON.parse(localStorage.getItem('webru_users') || '[]');
      const userIndex = users.findIndex(u => u.id === user.id);
      
      if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        localStorage.setItem('webru_users', JSON.stringify(users));
      }
      
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('webru_session', JSON.stringify(updatedUser));
      window.dispatchEvent(new Event('authChange'));
      return updatedUser;
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isConfigured,
      signInWithGoogle,
      signInWithEmail,
      signUpWithEmail,
      signOut,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
