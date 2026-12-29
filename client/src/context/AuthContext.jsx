import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('recipebox_token'));
  const [loading, setLoading] = useState(true);

  const persist = useCallback((nextToken, nextUser) => {
    if (nextToken) {
      localStorage.setItem('recipebox_token', nextToken);
      setToken(nextToken);
    } else {
      localStorage.removeItem('recipebox_token');
      setToken(null);
    }
    setUser(nextUser);
  }, []);

  useEffect(() => {
    const boot = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await authService.getMe();
        setUser(data.user);
      } catch {
        localStorage.removeItem('recipebox_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    boot();
  }, [token]);

  const login = async (credentials) => {
    const { data } = await authService.login(credentials);
    persist(data.token, data.user);
    return data.user;
  };

  const register = async (payload) => {
    const { data } = await authService.register(payload);
    persist(data.token, data.user);
    return data.user;
  };

  const logout = () => {
    persist(null, null);
  };

  const updateUser = (nextUser) => setUser(nextUser);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      updateUser,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
