import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export function AdminRoute({ children }) {
  const { appRole } = useAuth();
  if (appRole !== 'superadmin') return <Navigate to="/" replace />;
  return children;
}

export function RoleRoute({ allowed = [], children }) {
  const { appRole } = useAuth();
  if (!allowed.includes(appRole)) return <Navigate to="/" replace />;
  return children;
}
