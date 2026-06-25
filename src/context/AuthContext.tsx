import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  membershipTier: 'Sanctuary Member' | 'Drop-in Practitioner' | 'Unlimited Pass';
  joinedDate: string;
  authProvider?: 'email' | 'google';
  securityVerified?: boolean;
}

export interface UserBooking {
  id: string;
  className: string;
  date: string;
  time: string;
  instructorName: string;
  room: string;
}

interface AuthContextType {
  user: User | null;
  userBookings: UserBooking[];
  login: (email: string, name?: string, options?: { provider?: 'email' | 'google'; verified?: boolean }) => Promise<boolean>;
  signup: (email: string, name: string) => Promise<boolean>;
  logout: () => void;
  addUserBooking: (booking: UserBooking) => void;
  isAuthModalOpen: boolean;
  openAuthModal: (initialTab?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  authModalTab: 'signin' | 'signup';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('soma_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [userBookings, setUserBookings] = useState<UserBooking[]>(() => {
    try {
      const saved = localStorage.getItem('soma_user_bookings');
      return saved ? JSON.parse(saved) : [
        {
          id: 'soma-res-092',
          className: 'Restorative Sound Bath',
          date: '2026-08-08',
          time: '06:00 PM',
          instructorName: 'Aria Vance',
          room: 'Sun Loft'
        }
      ];
    } catch {
      return [];
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'signup'>('signin');

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('soma_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('soma_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('soma_user_bookings', JSON.stringify(userBookings));
    } catch (e) {
      console.error(e);
    }
  }, [userBookings]);

  const login = async (
    email: string,
    name?: string,
    options?: { provider?: 'email' | 'google'; verified?: boolean }
  ): Promise<boolean> => {
    // Simulate brief authentication latency
    await new Promise((resolve) => setTimeout(resolve, 400));

    const derivedName = name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    const loggedInUser: User = {
      id: `usr_${Math.random().toString(36).substring(2, 9)}`,
      name: derivedName,
      email: email.trim(),
      membershipTier: 'Sanctuary Member',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      authProvider: options?.provider || 'email',
      securityVerified: options?.verified ?? true
    };

    setUser(loggedInUser);
    setIsAuthModalOpen(false);
    return true;
  };

  const signup = async (email: string, name: string): Promise<boolean> => {
    return login(email, name);
  };

  const logout = () => {
    setUser(null);
  };

  const addUserBooking = (booking: UserBooking) => {
    setUserBookings((prev) => [booking, ...prev]);
  };

  const openAuthModal = (tab: 'signin' | 'signup' = 'signin') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userBookings,
        login,
        signup,
        logout,
        addUserBooking,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalTab
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
