import React from 'react';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { ProjectList } from '@/components/projects/ProjectList';
import { generateProjectsMetadata } from '@/lib/metadata';
import { routing } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  return generateProjectsMetadata(locale);
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEs = locale === 'es';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-zinc-200/80 p-6 sm:p-12 print:shadow-none print:border-none print:p-0">
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            {isEs ? 'Proyectos' : 'Projects'}
          </h1>
          <p className="mt-3 text-zinc-600 leading-relaxed">
            {isEs
              ? 'Proyectos en los que he trabajado, del más reciente al más antiguo.'
              : 'Projects I have worked on, newest first.'}
          </p>
        </header>
        <ProjectList locale={locale} />
      </div>
    </div>
  );
}
