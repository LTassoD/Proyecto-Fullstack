import React from 'react';
import SurfaceCard from '../atoms/SurfaceCard';
import StatusPill from '../atoms/StatusPill';
import AvatarBadge from '../atoms/AvatarBadge';

const statusTone = {
  EnRuta: 'info',
  Pendiente: 'warning',
  Completada: 'success',
  Retrasada: 'danger',
};

export default function RouteCard({ route }) {
  const tone = statusTone[route.estado] || 'info';
  return (
    <SurfaceCard className="route-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <p className="muted" style={{ margin: 0 }}>Ruta #{route.codigo}</p>
          <h4 style={{ margin: '6px 0' }}>{route.nombre}</h4>
          <p className="muted" style={{ margin: 0 }}>{route.paradas} paradas · {route.distancia} km</p>
        </div>
        <StatusPill label={route.estado} tone={tone} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
        <AvatarBadge label={route.chofer} />
        <div>
          <strong>{route.chofer}</strong>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>{route.camion}</p>
        </div>
      </div>
    </SurfaceCard>
  );
}
