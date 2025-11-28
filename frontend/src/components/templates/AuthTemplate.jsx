import React from 'react';

export default function AuthTemplate({ title, children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg,#dbeafe,#eff6ff)' }}>
      <div style={{ width: 380, padding: 28, borderRadius: 16, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 16 }}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
