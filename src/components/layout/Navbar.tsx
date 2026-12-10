'use client';

import React from 'react';
import { usePathname, Link } from '@/i18n/navigation';
import { cvData } from '@/data/cv-data';

const pages = [
  { href: '/', label: { en: 'CV', es: 'CV' } },
  { href: '/projects', label: { en: 'Projects', es: 'Proyectos' } },
] as const;

interface NavbarProps {
  locale: string;
}

export function Navbar({ locale }: NavbarProps) {
  const pathname = usePathname();
  const isEs = locale === 'es';
  const targetLocale = isEs ? 'en' : 'es';

  return (
    <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-zinc-200 no-print transition-all">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          className="flex min-w-0 flex-col text-left group"
        >
          <span className="font-bold text-zinc-900 group-hover:text-blue-600 transition-colors text-sm sm:text-lg">
            {cvData.personal.fullName}
          </span>
          <span className="text-xs text-zinc-500 hidden sm:inline">
            {isEs ? cvData.personal.title.es : cvData.personal.title.en}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ul className="flex items-center gap-1 text-xs sm:text-sm font-medium">
            {pages.map((page) => {
              const isCurrent = pathname === page.href;
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`px-2 py-1.5 rounded-md transition-colors ${
                      isCurrent ? 'text-blue-700 bg-blue-50' : 'text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    {isEs ? page.label.es : page.label.en}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Print Quick Action (the PDF and print styles only cover the CV page) */}
          {pathname === '/' && (
            <button
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md text-zinc-700 bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 transition-colors"
              title={isEs ? 'Imprimir CV' : 'Print CV'}
            >
              <span>🖨️</span>
              <span>{isEs ? 'Imprimir' : 'Print'}</span>
            </button>
          )}

          {/* Language Switcher */}
          <Link
            href={pathname}
            locale={targetLocale}
            className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors"
            aria-label={isEs ? 'Switch to English' : 'Cambiar a Español'}
          >
            <span className="hidden sm:inline" aria-hidden="true">🌐</span>
            <span>{isEs ? 'English' : 'Español'}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
