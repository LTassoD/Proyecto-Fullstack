import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import RoleLanding from '../pages/RoleLanding';
import ProductosPage from '../pages/ProductosPage';
import PedidosPage from '../pages/PedidosPage';
import PerfilPage from '../pages/PerfilPage';
import SuperAdminDashboard from '../pages/SuperAdminDashboard';
import EjecutivoDashboard from '../pages/EjecutivoDashboard';
import CoordinadorDashboard from '../pages/CoordinadorDashboard';
import { ProtectedRoute, AdminRoute, RoleRoute } from '../components/ProtectedRoute';

export default function RoutesConfig() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/register"
        element={
          <ProtectedRoute>
            <RoleRoute allowed={['superadmin']}>
              <RegisterPage />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <RoleLanding />
          </ProtectedRoute>
        }
      />
      <Route
        path="/superadmin"
        element={
          <ProtectedRoute>
            <RoleRoute allowed={['superadmin']}>
              <SuperAdminDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/ejecutivo"
        element={
          <ProtectedRoute>
            <RoleRoute allowed={['ejecutivo', 'superadmin', 'ADMIN']}>
              <EjecutivoDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinador"
        element={
          <ProtectedRoute>
            <RoleRoute allowed={['coordinador', 'superadmin', 'COORDINADOR']}>
              <CoordinadorDashboard />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/productos"
        element={
          <ProtectedRoute>
            <AdminRoute>
              <ProductosPage />
            </AdminRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pedidos"
        element={
          <ProtectedRoute>
            <RoleRoute allowed={['ejecutivo', 'coordinador', 'superadmin']}>
              <PedidosPage />
            </RoleRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/perfil"
        element={
          <ProtectedRoute>
            <PerfilPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
