import React from 'react';

export default function AvatarBadge({ label, color = '#0f5cc0' }) {
  const initials = label
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 32,
        height: 32,
        borderRadius: 10,
        background: `${color}22`,
        color,
        fontWeight: 700,
        fontSize: 13,
      }}
      title={label}
    >
      {initials}
    </span>
  );
}
