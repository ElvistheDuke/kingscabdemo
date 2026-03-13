'use client';

import { useState } from 'react';
import type { User } from '@/lib/types';

interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  login: (userData: { fullName: string; phoneNumber: string; email: string }) => void;
  logout: () => void;
}

export function useAuth(): AuthState {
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

  return {
    isLoggedIn: user !== null,
    user,
    login,
    logout,
  };
}
