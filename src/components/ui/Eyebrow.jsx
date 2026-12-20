import React from 'react';

/**
 * Small editorial label above a heading. Sentence case only — no uppercase
 * or wide tracking. Terracotta on paper, sand on dark bands.
 */
export default function Eyebrow({ children, onDark = false, className = '' }) {
  if (!children) return null;

  return (
    <span
      className={`block text-eyebrow font-semibold ${
        onDark ? 'text-sand-100' : 'text-ember-700'
      } ${className}`}
    >
      {children}
    </span>
  );
}
