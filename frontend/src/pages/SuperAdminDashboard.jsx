import React from 'react';
import DashboardTemplate from '../ui/templates/DashboardTemplate';
import StatCard from '../ui/molecules/StatCard';
import SurfaceCard from '../ui/atoms/SurfaceCard';
import AccentButton from '../ui/atoms/AccentButton';
import RouteCard from '../ui/molecules/RouteCard';

const highlights = [
  { title: 'Órdenes hoy', value: '42', trendLabel: '+8% vs ayer', tone: 'success' },
  { title: 'Rutas activas', value: '12', trendLabel: '3 pendientes', tone: 'warning' },
  { title: 'Clientes onboard', value: '187', trendLabel: '+12 esta semana', tone: 'info' },
];

const adminRoutes = [
  { codigo: 'RD-12', nombre: 'Gran Santiago Sur', paradas: 8, distancia: 32, estado: 'EnRuta', chofer: 'Carlos Díaz', camion: 'Camión 12 · Patente KL-3392' },
  { codigo: 'RD-07', nombre: 'Quilicura · Independencia', paradas: 6, distancia: 21, estado: 'Pendiente', chofer: 'María Silva', camion: 'Camión 07 · Patente HG-8821' },
  { codigo: 'RD-03', nombre: 'Providencia · Ñuñoa', paradas: 5, distancia: 16, estado: 'Completada', chofer: 'Luis Araya', camion: 'Camión 03 · Patente FR-2109' },
];

export default function SuperAdminDashboard() {
  return (
    <DashboardTemplate
      title="Panel Superadministrador"
      subtitle="Control global de operaciones, catálogo y equipos"
      actions={(
        <div className="d-flex gap-2">
          <AccentButton variant="soft" onClick={() => window.location.assign('/register')}>Crear usuario</AccentButton>
          <AccentButton onClick={() => window.location.assign('/productos')}>Gestionar catálogo</AccentButton>
        </div>
      )}
    >
      <div className="grid grid-2">
        {highlights.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <div style={{ marginTop: 18 }} />
      <div className="grid grid-2">
        <SurfaceCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h5 style={{ margin: 0 }}>Flujo de aprobación</h5>
              <p className="muted" style={{ margin: 0 }}>Basado en AdminReportes/AdminAsignación</p>
            </div>
            <AccentButton variant="soft" onClick={() => window.location.assign('/coordinador')}>
              Ir a coordinación
            </AccentButton>
          </div>
          <ul style={{ margin: 14, paddingLeft: 18, color: 'var(--muted)' }}>
            <li>Revisa reportes y métricas por zona</li>
            <li>Asigna rutas críticas a coordinadores</li>
            <li>Publica materiales y catálogos (productos)</li>
          </ul>
        </SurfaceCard>

        <SurfaceCard>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h5 style={{ margin: 0 }}>Usuarios y equipos</h5>
              <p className="muted" style={{ margin: 0 }}>Inspirado en AdminUsuario/AdminVehículos</p>
            </div>
            <AccentButton variant="soft" onClick={() => window.location.assign('/perfil')}>
              Ver perfil
            </AccentButton>
          </div>
          <ul style={{ margin: 14, paddingLeft: 18, color: 'var(--muted)' }}>
            <li>Audita roles (superadmin, coordinador, ejecutivo)</li>
            <li>Define flota (camiones/choferes) y permisos</li>
            <li>Sincroniza con móviles para disponibilidad</li>
          </ul>
        </SurfaceCard>
      </div>

      <div style={{ marginTop: 18 }} />
      <div className="grid grid-2">
        {adminRoutes.map((route) => (
          <RouteCard key={route.codigo} route={route} />
        ))}
      </div>
    </DashboardTemplate>
  );
}
