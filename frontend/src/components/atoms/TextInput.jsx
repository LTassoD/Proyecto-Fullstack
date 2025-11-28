import React from 'react';

export default function TextInput({ label, style, ...rest }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
      {label && <span style={{ fontSize: 12, color: '#4b5563', fontWeight: 600 }}>{label}</span>}
      <input
        {...rest}
        style={{
          padding: '10px 12px',
          borderRadius: 10,
          border: '1px solid #d1d5db',
          fontSize: 14,
          outline: 'none',
          ...style,
        }}
      />
    </label>
  );
}
