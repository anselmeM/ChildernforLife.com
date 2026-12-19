import React from 'react';
import { Link } from 'react-router-dom';

// One button, six jobs. The palette already decides which colour may carry
// text: ember-600 (5.26:1) is the solid CTA, sun-500 is decorative only and
// therefore never appears here. `ocean` (ocean-700 + white, 7.47:1) is the
// teal action fill — ocean-500 + white was below AA at button text sizes.
const BASE =
  'inline-flex items-center justify-center gap-2 rounded-xl font-bold uppercase tracking-wider transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60';

const VARIANTS = {
  primary: 'bg-ember-600 text-white shadow-sm hover:bg-ember-700',
  accent: 'bg-maize-400 text-ocean-900 shadow-sm hover:bg-maize-500',
  secondary: 'border-2 border-ocean-700 text-ocean-700 hover:bg-ocean-700 hover:text-white',
  ocean: 'bg-ocean-700 text-white shadow-sm hover:bg-ocean-800',
  // Volunteer identity only — leaf background with dark ocean text; never
  // reuse for Donate or generic decoration.
  volunteer: 'bg-leaf-500 text-ocean-900 shadow-sm hover:bg-leaf-500/90',
  quiet: 'text-ocean-700 hover:text-ember-600',
  onDark: 'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20',
};

const SIZES = {
  sm: 'px-4 py-2.5 text-xs',
  md: 'px-6 py-3.5 text-xs',
  lg: 'px-8 py-4 text-sm',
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
  const classes = `${BASE} ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`;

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
