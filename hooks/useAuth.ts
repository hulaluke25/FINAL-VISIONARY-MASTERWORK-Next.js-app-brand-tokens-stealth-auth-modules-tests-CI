'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  username: string;
  role: string;
  name: string;
  environment: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (user: Omit<User, 'environment'>, environment: string) => Promise<void>;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: async (user, environment) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        set({
          isAuthenticated: true,
          user: { ...user, environment },
        });
      },
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);