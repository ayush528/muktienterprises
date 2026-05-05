'use client';

import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AdminUser, adminLogin as apiLogin, adminLogout as apiLogout, adminMe } from '@/lib/adminApi';

interface AuthContextValue {
  admin: AdminUser | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = window.localStorage.getItem('mukti_admin_token');
    if (!token) {
      setLoading(false);
      return;
    }

    adminMe()
      .then((data) => setAdmin(data))
      .catch(() => window.localStorage.removeItem('mukti_admin_token'))
      .finally(() => setLoading(false));
  }, []);

  const login = async (username: string, password: string) => {
    const data = await apiLogin({ username, password });
    window.localStorage.setItem('mukti_admin_token', data.token);
    setAdmin(data.admin);
  };

  const logout = () => {
    apiLogout().catch(() => undefined);
    window.localStorage.removeItem('mukti_admin_token');
    setAdmin(null);
    window.location.href = '/admin/login';
  };

  const value = useMemo(() => ({ admin, loading, login, logout }), [admin, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
