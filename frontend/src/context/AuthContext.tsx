'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiFetch, getAuthToken, setAuthToken } from '@/services/api';
import type { AuthUser } from '@/types';

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  loginWithToken: (token: string, userData: AuthUser) => void;
  logout: () => void;
  updateWalletBalance: (balance: number) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const res = await apiFetch<{
        success: boolean;
        data: {
          id: string;
          email: string;
          role: AuthUser['role'];
          isVerified: boolean;
          profile?: { fullName?: string; avatarUrl?: string | null };
          wallet?: { balance?: number };
        };
      }>('/auth/me');
      const d = res.data;
      setUser({
        id: d.id,
        email: d.email,
        role: d.role,
        isVerified: d.isVerified,
        fullName: d.profile?.fullName || d.email,
        avatarUrl: d.profile?.avatarUrl || null,
        walletBalance: d.wallet?.balance ?? 0,
      });
    } catch {
      setAuthToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const loginWithToken = (token: string, userData: AuthUser) => {
    setAuthToken(token);
    setUser(userData);
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
  };

  const updateWalletBalance = (balance: number) => {
    setUser((prev) => (prev ? { ...prev, walletBalance: balance } : null));
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, refreshUser, loginWithToken, logout, updateWalletBalance }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
