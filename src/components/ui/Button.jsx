import React from 'react';
import { Link } from 'react-router-dom';

// Flat editorial button: sentence case, 4px control radius, no shadows or
// pill shapes. `primary` (ember) is the action on light surfaces; `accent`
// is the paper button for dark ink/photo bands; `secondary` is an ink outline.
const BASE =
  'inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-60';

const VARIANTS = {
  primary: 'bg-ember-600 text-white hover:bg-ember-700',
  accent: 'bg-sand-50 text-ocean-900 hover:bg-white',
  secondary: 'border border-ocean-900 text-ocean-900 hover:bg-ocean-900 hover:text-sand-50',
  ocean: 'bg-ocean-800 text-white hover:bg-ocean-900',
  quiet: 'px-0 text-ocean-900 underline decoration-1 underline-offset-4 hover:text-ember-700',
  onDark: 'border border-sand-50/50 text-sand-50 hover:bg-sand-50 hover:text-ocean-900',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm',
};

/**
 * Renders a <Link> when `to` is given, an <a> for `href`, a <button> otherwise.
 * Any other prop (onClick, type, aria-*) is forwarded.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const sizeClass = variant === 'quiet' ? '' : (SIZES[size] ?? SIZES.md);
  const classes = `${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${sizeClass} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
