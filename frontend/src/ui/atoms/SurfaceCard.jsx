import React from 'react';

export default function SurfaceCard({ children, padding = '16px', className = '' }) {
  return (
    <div className={`surface ${className}`} style={{ padding }}>
      {children}
    </div>
  );
}
