import React from 'react';

export default function Button({ variant = 'primary', children, style, ...rest }) {
  const palette = variant === 'primary'
    ? { backgroundColor: '#2563eb', color: '#fff' }
    : { backgroundColor: '#e5e7eb', color: '#1f2937' };

  return (
    <button
      {...rest}
      style={{
        padding: '10px 16px',
        borderRadius: 10,
        border: 'none',
        fontWeight: 700,
        cursor: 'pointer',
        ...palette,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
