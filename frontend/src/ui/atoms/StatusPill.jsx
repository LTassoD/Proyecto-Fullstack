import React from 'react';

const palette = {
  success: { bg: 'rgba(15,157,88,0.12)', color: '#0f9d58' },
  warning: { bg: 'rgba(245,158,11,0.15)', color: '#c07204' },
  danger: { bg: 'rgba(225,29,72,0.12)', color: '#e11d48' },
  info: { bg: 'rgba(15,92,192,0.12)', color: '#0f5cc0' },
  neutral: { bg: 'rgba(107,114,128,0.12)', color: '#374151' },
};

export default function StatusPill({ label, tone = 'info' }) {
  const colors = palette[tone] || palette.info;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 10px',
        borderRadius: 999,
        fontWeight: 600,
        fontSize: 12,
        background: colors.bg,
        color: colors.color,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          background: colors.color,
        }}
      />
      {label}
    </span>
  );
}
