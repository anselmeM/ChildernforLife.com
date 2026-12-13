import React from 'react';

// `none` leaves the surface to the caller, so a page can layer its own
// translucent treatment without two background utilities fighting.
const TONES = {
  shell: 'bg-white border-sand-200',
  sand: 'bg-sand-50 border-sand-200',
  ocean: 'bg-ocean-700 border-ocean-600 text-white',
  none: '',
};

/**
 * Surface primitive. `rounded-card` is the 16px step of the radius scale;
 * `shadow-lift` is the single elevation step the system allows.
 */
export default function Card({ as: Tag = 'div', tone = 'shell', padding = 'default', className = '', children, ...rest }) {
  const spacing = padding === 'none' ? '' : padding === 'tight' ? 'p-5' : 'p-6 md:p-8';

  return (
    <Tag
      className={`rounded-card border ${TONES[tone] ?? TONES.shell} ${spacing} shadow-sm ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
