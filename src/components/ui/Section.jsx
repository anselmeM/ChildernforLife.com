import React from 'react';

// Page rhythm lives here rather than in 48 copies of "py-16 sm:py-20".
const TONES = {
  shell: 'bg-white',
  sand: 'bg-sand-50',
  mist: 'bg-sand-100',
  ocean: 'bg-ocean-700 text-white',
};

const WIDTHS = {
  content: 'max-w-content',
  wide: 'max-w-7xl',
  narrow: 'max-w-3xl',
};

/**
 * A vertically-padded page band with a centred container.
 * Pass `tone="ocean"` for the dark bands; `width` controls the container.
 */
export default function Section({
  as: Tag = 'section',
  tone = 'shell',
  width = 'content',
  spacing = 'default',
  className = '',
  children,
  ...rest
}) {
  const padding = spacing === 'tight' ? 'py-12 sm:py-14' : 'py-16 sm:py-20 lg:py-24';

  return (
    <Tag className={`${padding} ${TONES[tone] ?? TONES.shell} ${className}`} {...rest}>
      <div className={`mx-auto ${WIDTHS[width] ?? WIDTHS.content} px-4 sm:px-6 lg:px-8`}>{children}</div>
    </Tag>
  );
}
