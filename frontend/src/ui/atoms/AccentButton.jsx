import React from 'react';

const styles = {
  primary: {
    background: 'linear-gradient(120deg, var(--primary), var(--primary-strong))',
    color: '#fff',
    border: 'none',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--primary)',
    border: '1px solid var(--primary)',
  },
  soft: {
    background: 'rgba(15, 92, 192, 0.08)',
    color: 'var(--primary-strong)',
    border: 'none',
  },
};

export default function AccentButton({
  children,
  variant = 'primary',
  icon,
  className = '',
  ...rest
}) {
  return (
    <button
      className={`btn ${className}`}
      style={{
        ...styles[variant],
        borderRadius: '10px',
        padding: '10px 14px',
        fontWeight: 600,
      }}
      {...rest}
    >
      {icon && <span style={{ marginRight: 8 }}>{icon}</span>}
      {children}
    </button>
  );
}
