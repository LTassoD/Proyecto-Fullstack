import React from 'react';

export default function Title({ text, subtitle }) {
  return (
    <header style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 12 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#111827', margin: 0 }}>{text}</h1>
      {subtitle && <p style={{ margin: 0, color: '#6b7280', fontSize: 14 }}>{subtitle}</p>}
    </header>
  );
}
