import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
            light ? 'text-gold-light' : 'text-gold'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-navy dark:text-white'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-gold ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? 'text-slate-200' : 'text-slatebrand dark:text-slate-300'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
