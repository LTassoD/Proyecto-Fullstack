import React from 'react';
import SurfaceCard from '../atoms/SurfaceCard';

export default function DashboardTemplate({ title, subtitle, actions, children }) {
  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28 }}>{title}</h1>
          {subtitle && <p className="muted" style={{ margin: '6px 0 0' }}>{subtitle}</p>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
      </div>
      <SurfaceCard padding="18px">{children}</SurfaceCard>
    </div>
  );
}
