import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginApi, meApi, registerApi, setAuthToken } from '../services/api';

const AuthContext = createContext(null);
const ROLE_MAP_KEY = 'appRoleByEmail';

const mapBackendRolesToApp = (roles = []) => {
  if (roles.includes('ADMIN')) return 'superadmin';
  if (roles.includes('COORDINADOR')) return 'coordinador';
  if (roles.includes('EJECUTIVO')) return 'ejecutivo';
  return 'ejecutivo';
};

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

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (token) {
      setAuthToken(token);
    } else {
      setAuthToken(null);
    }
  }, [token]);

  useEffect(() => {
    const restore = async () => {
      try {
        if (!token) return;
        if (!user) {
          const me = await meApi();
          const appRole = mapBackendRolesToApp(me.roles || []);
          const safeUser = { ...me, appRole };
          setUser(safeUser);
          localStorage.setItem('user', JSON.stringify(safeUser));
          persistRole(me.email, appRole);
        }
      } catch {
        setToken(null);
        setUser(null);
        setAuthToken(null);
      } finally {
        setIsLoading(false);
      }
    };
    restore();
  }, [token]);

  const login = async (email, password) => {
    const data = await loginApi({ email, password });
    const appRole = mapBackendRolesToApp(data.user.roles || []);
    const safeUser = { ...data.user, appRole };
    setToken(data.token);
    setUser(safeUser);
    persistRole(data.user.email, appRole);
    navigate('/');
  };

  const register = async (payload) => {
    const { appRole = 'ejecutivo', ...rest } = payload;
    const data = await registerApi({
      ...rest,
      appRole,
      admin: appRole === 'superadmin',
    });
    const resolvedRole = appRole === 'superadmin' ? 'superadmin' : mapBackendRolesToApp(data.user.roles || []);
    const safeUser = { ...data.user, appRole: resolvedRole };
    persistRole(data.user.email, resolvedRole);
    setToken(data.token);
    setUser(safeUser);
    navigate('/');
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setAuthToken(null);
    navigate('/login');
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isLoading,
      appRole: user?.appRole || mapBackendRolesToApp(user?.roles || []),
      roles: user?.roles || [],
      login,
      logout,
      register,
    }),
    [token, user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
