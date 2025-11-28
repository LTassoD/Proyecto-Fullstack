import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <div className="page">Cargando sesión...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export function AdminRoute({ children }) {
  const { appRole, roles } = useAuth();
  const hasAdmin = appRole === 'superadmin' || roles?.includes('ADMIN');
  if (!hasAdmin) return <Navigate to="/" replace />;
  return children;
}

export function RoleRoute({ allowed = [], children }) {
  const { appRole, roles, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const normalizedAllowed = allowed.map((r) => r.toString().toUpperCase());
  const hasBackendRole = roles?.some((r) => normalizedAllowed.includes(r.toUpperCase()));
  const hasAppRole = normalizedAllowed.includes(appRole?.toUpperCase());
  if (!hasBackendRole && !hasAppRole) return <Navigate to="/" replace />;
  return children;
}
