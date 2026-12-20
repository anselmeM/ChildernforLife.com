import React from 'react';

// Flat paper surfaces: hairline borders, 10px panel radius, no shadow.
const TONES = {
  shell: 'bg-white border-sand-200',
  sand: 'bg-sand-50 border-sand-200',
  ocean: 'bg-ocean-900 border-ocean-800 text-sand-50',
  none: '',
};

/**
 * Flat editorial surface primitive. 10px `rounded-panel` panel; depth comes
 * from a 1px border, never a shadow.
 */
export default function Card({ as: Tag = 'div', tone = 'shell', padding = 'default', className = '', children, ...rest }) {
  const spacing = padding === 'none' ? '' : padding === 'tight' ? 'p-5' : 'p-6 md:p-8';

  return (
    <Tag
      className={`rounded-panel border ${TONES[tone] ?? TONES.shell} ${spacing} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
