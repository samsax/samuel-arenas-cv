import React from 'react';
import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Section } from '@/components/ui/Section';
import { StatTiles } from '@/components/impact/StatTiles';
import { YearCharts } from '@/components/impact/YearCharts';
import { cvData } from '@/data/cv-data';
import { impact, impactStart } from '@/data/impact';
import { formatMonthYear } from '@/lib/format-date';
import { generateImpactMetadata } from '@/lib/metadata';
import { routing } from '@/i18n/routing';

// Hidden page: shared by URL only. Do not link it from the navbar, sitemap or
// llms.txt; its metadata sets `noindex, nofollow`.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }
  return generateImpactMetadata(locale);
}

export default async function ImpactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEs = locale === 'es';
  const lang = isEs ? 'es' : 'en';
  const asOfMonth = impact.asOf.slice(0, 7);
  const range = `${formatMonthYear(impactStart, locale)} – ${formatMonthYear(asOfMonth, locale)}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-zinc-200/80 p-6 sm:p-12 print:shadow-none print:border-none print:p-0">
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            {isEs ? 'Impacto' : 'Impact'}
          </h1>
          <p className="mt-3 text-zinc-600 leading-relaxed">
            {isEs
              ? `Mi trabajo en Procore (a través de FullStack Labs) en números, ${range}.`
              : `My work at Procore (through FullStack Labs) in numbers, ${range}.`}
          </p>
        </header>

        <p className="mb-10 rounded-xl bg-blue-50 p-6 sm:p-8">
          <span className="block text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
            {impact.hero.value[lang]}
          </span>
          <span className="mt-3 block text-base leading-relaxed text-zinc-700 sm:text-lg">
            {impact.hero.label[lang]}
          </span>
        </p>

        <Section id="totals" title={isEs ? 'Totales' : 'Totals'}>
          <StatTiles stats={impact.stats} locale={locale} />
        </Section>

        <Section id="per-year" title={isEs ? 'Por año' : 'Per year'}>
          <YearCharts series={impact.series} locale={locale} />
        </Section>

        <Section id="highlights" title={isEs ? 'Resultados clave' : 'Key results'}>
          <ul className="list-disc space-y-2 pl-5 text-zinc-700 leading-relaxed marker:text-blue-600">
            {impact.highlights.map((highlight) => (
              <li key={highlight.en}>{highlight[lang]}</li>
            ))}
          </ul>
        </Section>

        <p className="mb-6 text-zinc-700">
          {isEs ? '¿Quieres más detalles? ' : 'Want the details? '}
          <a href={`/${locale}`} className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900">
            {isEs ? 'Lee mi CV' : 'Read my CV'}
          </a>
          {isEs ? ' o ' : ' or '}
          <a
            href={`mailto:${cvData.personal.email}`}
            className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900"
          >
            {isEs ? 'escríbeme' : 'email me'}
          </a>
          .
        </p>

        <p className="border-t border-zinc-200 pt-6 text-xs leading-relaxed text-zinc-500">
          {isEs
            ? `Datos de GitHub y Jira, tomados el ${formatDay(impact.asOf, locale)}. 2026 llega hasta esa fecha. Los pull requests incluyen cambios pequeños, como actualizaciones de versiones.`
            : `Data from GitHub and Jira, collected on ${formatDay(impact.asOf, locale)}. 2026 runs up to that date. Pull request counts include small changes, such as version bumps.`}
        </p>
      </div>
    </div>
  );
}

function formatDay(isoDate: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-CO' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
