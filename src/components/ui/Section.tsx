import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  /** Short line shown right under the heading, such as a date range. */
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, title, subtitle, children, className = '' }: SectionProps) {
  return (
    <section id={id} aria-label={title} className={`mb-10 print:mb-3 ${className}`}>
      <h2
        className={`text-xl sm:text-2xl font-bold text-blue-700 tracking-tight border-b-2 border-blue-600 pb-1.5 ${
          subtitle ? 'mb-2' : 'mb-5'
        } print:mb-3 print:break-after-avoid flex items-center justify-between`}
      >
        <span>{title}</span>
      </h2>
      {subtitle && <p className="mb-4 text-xs text-zinc-500 font-mono">{subtitle}</p>}
      {children}
    </section>
  );
}
