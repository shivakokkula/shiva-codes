import { createContext, useContext, useMemo, useState } from 'react';
import { clearTokens, getAccessToken, setTokens } from '../lib/token-storage';
import { login as loginApi } from '../services/auth.service';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setAuthenticated] = useState(Boolean(getAccessToken()));

  const login = async (payload) => {
    const data = await loginApi(payload);
    setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
    setUser(data.user);
    setAuthenticated(true);
  };

  const logout = () => {
    clearTokens();
    setUser(null);
    setAuthenticated(false);
  };

  const value = useMemo(() => ({ user, isAuthenticated, login, logout }), [user, isAuthenticated]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
