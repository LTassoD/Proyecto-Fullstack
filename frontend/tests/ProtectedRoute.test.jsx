import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute, AdminRoute, RoleRoute } from '../src/components/ProtectedRoute';

let authState;
// Mock de useAuth para controlar estado de sesión/rol
vi.mock('../src/components/AuthProvider', () => ({
  useAuth: () => authState
}));

describe('Rutas protegidas', () => {
  beforeEach(() => {
    authState = {
      isAuthenticated: false,
      isLoading: false,
      appRole: 'ejecutivo',
      roles: ['EJECUTIVO']
    };
  });

  it('ProtectedRoute permite acceso cuando está autenticado', () => {
    authState.isAuthenticated = true;
    render(
      <MemoryRouter initialEntries={['/privada']}>
        <Routes>
          <Route
            path="/privada"
            element={
              <ProtectedRoute>
                <div>Contenido Privado</div>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<div>Pantalla Login</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText('Contenido Privado')).toBeInTheDocument();
  });

  it('ProtectedRoute redirige a login cuando no está autenticado', () => {
    authState.isAuthenticated = false;
    render(
      <MemoryRouter initialEntries={['/privada']}>
        <Routes>
          <Route
            path="/privada"
            element={
              <ProtectedRoute>
                <div>Contenido Privado</div>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<div>Pantalla Login</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText('Pantalla Login')).toBeInTheDocument();
  });

  it('AdminRoute permite solo appRole superadmin', () => {
    authState.isAuthenticated = true;
    authState.appRole = 'superadmin';
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <div>Zona Admin</div>
              </AdminRoute>
            }
          />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText('Zona Admin')).toBeInTheDocument();
  });

  it('RoleRoute permite acceso solo a roles permitidos', () => {
    authState.isAuthenticated = true;
    authState.appRole = 'coordinador';
    render(
      <MemoryRouter initialEntries={['/coordinador']}>
        <Routes>
          <Route
            path="/coordinador"
            element={
              <RoleRoute allowed={['coordinador', 'superadmin']}>
                <div>Zona Coordinador</div>
              </RoleRoute>
            }
          />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByText('Zona Coordinador')).toBeInTheDocument();
  });
});
