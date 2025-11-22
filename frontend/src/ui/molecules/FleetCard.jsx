import React from 'react';
import SurfaceCard from '../atoms/SurfaceCard';
import StatusPill from '../atoms/StatusPill';

export default function FleetCard({ title, items }) {
  return (
    <SurfaceCard>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h5 style={{ margin: 0 }}>{title}</h5>
        <StatusPill label={`${items.length} activos`} tone="info" />
      </div>
      <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
        {items.map((it) => (
          <div
            key={it.id}
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{it.nombre}</strong>
              <span className="muted">{it.tipo || it.estado}</span>
            </div>
            {it.detalle && <p className="muted" style={{ margin: '4px 0 0' }}>{it.detalle}</p>}
          </div>
        ))}
      </div>
    </SurfaceCard>
  );
}
