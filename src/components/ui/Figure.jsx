import React from 'react';

/**
 * Editorial figure: natural-ratio photo with an optional caption and credit.
 * Photos are sharp-edged (no rounded cards) and keep their natural color.
 */
export default function Figure({
  src,
  alt = '',
  caption,
  credit,
  ratio = 'aspect-[4/3]',
  imgClassName = '',
  className = '',
  loading = 'lazy',
}) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden bg-sand-100 ${ratio}`}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
      {(caption || credit) && (
        <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-body-sm text-stone-600">
          {caption ? <span>{caption}</span> : <span />}
          {credit ? <span>{credit}</span> : null}
        </figcaption>
      )}
    </figure>
  );
}
