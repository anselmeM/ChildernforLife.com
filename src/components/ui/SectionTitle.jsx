import React from 'react';
import Eyebrow from './Eyebrow';

/**
 * Eyebrow + heading + lede as one unit, so the spacing above and below a
 * section heading stops being re-invented on every page.
 */
export default function SectionTitle({ eyebrow, title, lede, align = 'left', onDark = false, as: Tag = 'h2', className = '' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow ? (
        <Eyebrow onDark={onDark} className="mb-3">
          {eyebrow}
        </Eyebrow>
      ) : null}

      {title ? (
        <Tag className={`display text-2xl sm:text-3xl lg:text-[38px] ${onDark ? 'text-white' : 'text-ocean-900'}`}>{title}</Tag>
      ) : null}

      {lede ? (
        <p
          className={`mt-4 max-w-2xl text-base font-semibold leading-relaxed ${
            onDark ? 'text-sand-100' : 'text-stone-600'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
