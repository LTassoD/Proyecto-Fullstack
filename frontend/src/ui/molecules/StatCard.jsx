import React from 'react';
import SurfaceCard from '../atoms/SurfaceCard';
import StatusPill from '../atoms/StatusPill';

export default function StatCard({ title, value, trendLabel, tone = 'info' }) {
  return (
    <SurfaceCard>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p className="muted" style={{ margin: 0 }}>{title}</p>
          <h3 style={{ margin: '8px 0 0', fontSize: 28 }}>{value}</h3>
        </div>
        {trendLabel && <StatusPill label={trendLabel} tone={tone} />}
      </div>
    </SurfaceCard>
  );
}
