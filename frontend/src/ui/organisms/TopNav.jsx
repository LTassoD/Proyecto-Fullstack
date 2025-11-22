import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AccentButton from '../atoms/AccentButton';
import StatusPill from '../atoms/StatusPill';
import { useAuth } from '../../components/AuthProvider';

export default function TopNav() {
  const { isAuthenticated, logout, user, appRole } = useAuth();
  const navigate = useNavigate();

  const menuByRole = {
    superadmin: [
      { to: '/superadmin', label: 'Superadmin' },
      { to: '/productos', label: 'Productos' },
      { to: '/pedidos', label: 'Pedidos' },
    ],
    ejecutivo: [
      { to: '/ejecutivo', label: 'Ejecutivo' },
      { to: '/pedidos', label: 'Pedidos' },
    ],
    coordinador: [
      { to: '/coordinador', label: 'Coordinador' },
      { to: '/pedidos', label: 'Pedidos' },
    ],
  };

  const navItems = isAuthenticated ? menuByRole[appRole] || [] : [];

  return (
    <header
      className="surface"
      style={{
        margin: 16,
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      <Link to="/" style={{ fontWeight: 800, letterSpacing: 0.4, color: 'var(--primary)' }}>
        EcoLogística Web
      </Link>

      <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="muted"
            style={{
              padding: '8px 10px',
              borderRadius: 10,
              fontWeight: 600,
            }}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {isAuthenticated ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <StatusPill label={appRole === 'superadmin' ? 'Superadmin' : appRole} tone="info" />
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 700 }}>{user?.name}</div>
            <div className="muted" style={{ fontSize: 13 }}>{user?.email}</div>
          </div>
          <AccentButton variant="ghost" onClick={() => { logout(); navigate('/login'); }}>
            Salir
          </AccentButton>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8 }}>
          <AccentButton variant="ghost" onClick={() => navigate('/login')}>Ingresar</AccentButton>
          <AccentButton onClick={() => navigate('/register')}>Crear cuenta</AccentButton>
        </div>
      )}
    </header>
  );
}
