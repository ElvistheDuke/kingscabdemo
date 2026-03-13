'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '@/lib/types';

interface AuthContextValue {
  isLoggedIn: boolean;
  user: User | null;
  login: (userData: { fullName: string; phoneNumber: string; email: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function login(userData: { fullName: string; phoneNumber: string; email: string }) {
    const newUser: User = {
      id: crypto.randomUUID(),
      fullName: userData.fullName,
      phoneNumber: userData.phoneNumber,
      email: userData.email,
      role: 'customer',
      isLoggedIn: true,
    };
    setUser(newUser);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn: user !== null, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
