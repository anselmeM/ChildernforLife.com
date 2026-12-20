import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Eyebrow from './Eyebrow';

const HEIGHTS = {
  compact: 'min-h-[220px] sm:min-h-[260px]',
  default: 'min-h-[260px] sm:min-h-[320px] lg:min-h-[380px]',
  tall: 'min-h-[360px] sm:min-h-[440px] lg:min-h-[520px]',
};

/**
 * The photo header used by most inner pages.
 *
 * Differences from the markup it replaces: the photo is a real <img> (so it
 * can be prioritised and lazily skipped by screen readers when decorative)
 * instead of a CSS background, and the fixed-attachment parallax is gone —
 * it repainted the photo on every scroll frame and is ignored on iOS anyway.
 *
 * `image` is optional: without it the header falls back to solid ocean-700,
 * which is what Contact used to hand-roll.
 *
 * `align="bottom"` pins the content to the foot of the photo (the detail
 * pages and country pages). `width="narrow"` matches their max-w-4xl
 * measure, and `meta` renders a row (tag chip, date) above the title.
 * `titleClassName` replaces the default title sizing entirely.
 */
export default function PageHero({
  image,
  imageAlt = '',
  eyebrow,
  meta,
  title,
  titleClassName = 'text-3xl sm:text-4xl lg:text-5xl',
  lede,
  back,
  height = 'default',
  align = 'center',
  width = 'wide',
  overlayClassName = 'bg-ocean-900/70',
  className = '',
  children,
}) {
  const bottom = align === 'bottom';

  return (
    <header
      className={`relative isolate flex overflow-hidden ${
        bottom ? 'items-end' : 'items-center'
      } ${HEIGHTS[height] ?? HEIGHTS.default} ${image ? '' : 'bg-ocean-700'} ${className}`}
    >
      {image ? (
        <>
          <img
            src={image}
            alt={imageAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className={`absolute inset-0 -z-10 ${overlayClassName}`} aria-hidden="true" />
        </>
      ) : null}

      <div
        className={`mx-auto w-full ${width === 'narrow' ? 'max-w-4xl' : 'max-w-7xl'} px-4 sm:px-6 lg:px-8 ${
          bottom ? 'pb-12 pt-20 sm:pb-16 lg:pb-24' : 'py-12'
        }`}
      >
        {back ? (
          <Link
            to={back.to}
            className="mb-5 inline-flex items-center gap-1 text-xs font-medium text-sand-50 transition-colors hover:text-white"
          >
            <ChevronLeft size={15} className="stroke-[2]" aria-hidden="true" />
            {back.label}
          </Link>
        ) : null}

        <div className="motion-page max-w-3xl text-white">
          {meta ? <div className="mb-3 flex items-center gap-3 text-meta text-sand-100">{meta}</div> : null}
          {eyebrow ? (
            <Eyebrow onDark className="mb-3">
              {eyebrow}
            </Eyebrow>
          ) : null}
          <h1 className={`display mb-3 ${titleClassName}`}>{title}</h1>
          {lede ? <p className="max-w-2xl text-body font-medium leading-relaxed text-sand-100 sm:text-lede">{lede}</p> : null}
          {children}
        </div>
      </div>
    </header>
  );
}
