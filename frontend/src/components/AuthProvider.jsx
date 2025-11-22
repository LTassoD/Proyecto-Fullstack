import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginApi, registerApi, setAuthToken } from '../services/api';

const AuthContext = createContext(null);
const ROLE_MAP_KEY = 'appRoleByEmail';

function readRoleMap() {
  try {
    return JSON.parse(localStorage.getItem(ROLE_MAP_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function persistRole(email, appRole) {
  const map = readRoleMap();
  map[email] = appRole;
  localStorage.setItem(ROLE_MAP_KEY, JSON.stringify(map));
}

function deriveAppRole(user, fallback = 'ejecutivo') {
  if (!user) return null;
  const map = readRoleMap();
  if (user.roles?.includes('ADMIN')) return 'superadmin';
  if (map[user.email]) return map[user.email];
  return fallback;
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      localStorage.setItem('token', token);
    } else {
      setAuthToken(null);
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = async (email, password) => {
    const data = await loginApi({ email, password });
    const resolvedRole = deriveAppRole(data.user);
    setToken(data.token);
    setUser({ ...data.user, appRole: resolvedRole });
    if (resolvedRole !== 'superadmin') persistRole(data.user.email, resolvedRole);
    navigate('/');
  };

  const register = async (payload) => {
    const { appRole = 'ejecutivo', ...rest } = payload;
    const data = await registerApi({
      ...rest,
      appRole,
      admin: appRole === 'superadmin',
    });
    const resolvedRole = appRole === 'superadmin' ? 'superadmin' : appRole;
    persistRole(data.user.email, resolvedRole);
    setToken(data.token);
    setUser({ ...data.user, appRole: resolvedRole });
    navigate('/');
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      role: user?.appRole || deriveAppRole(user),
      appRole: user?.appRole || deriveAppRole(user),
      roles: user?.roles || [],
      login,
      logout,
      register,
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
