import React from 'react';
import RouteCard from '../../ui/molecules/RouteCard';

export default function RouteList({ routes, onEdit }) {
  return (
    <div className="grid" style={{ gap: 10 }}>
      {routes.map((r) => (
        <div key={r.codigo} style={{ cursor: 'pointer' }} onClick={() => onEdit(r)}>
          <RouteCard route={r} />
        </div>
      ))}
      {routes.length === 0 && <p className="text-muted">No hay rutas disponibles.</p>}
    </div>
  );
}
