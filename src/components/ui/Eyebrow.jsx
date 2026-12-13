import React from 'react';

/**
 * The small uppercase label that sits above a heading.
 * On dark bands it uses maize-400 (4.79:1 on ocean-700); on light it uses
 * ember-600 (5.26:1) so the accent stays legible.
 */
export default function Eyebrow({ children, onDark = false, className = '' }) {
  if (!children) return null;

  return (
    <span
      className={`block text-[11px] font-black uppercase tracking-[0.2em] ${
        onDark ? 'text-maize-400' : 'text-ember-600'
      } ${className}`}
    >
      {children}
    </span>
  );
}
