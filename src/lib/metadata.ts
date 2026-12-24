import type { Metadata } from 'next';
import { cvData } from '@/data/cv-data';

export const BASE_URL = 'https://samuel-arenas-cv.vercel.app';

interface PageMetadataOptions {
  locale: string;
  /** Path after the locale, such as `/projects`. Empty for the CV page. */
  path: string;
  title: string;
  description: string;
  type: 'profile' | 'website';
}

/**
 * Metadata that every page shares: title, description, social cards and language URLs.
 * Does not set `robots`: a page without it inherits `index, follow` from the locale layout.
 */
function buildPageMetadata({ locale, path, title, description, type }: PageMetadataOptions): Metadata {
  const url = `${BASE_URL}/${locale}${path}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: `${cvData.personal.fullName} — CV`,
      locale: locale === 'es' ? 'es_CO' : 'en_US',
      type,
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE_URL}/en${path}`,
        es: `${BASE_URL}/es${path}`,
      },
    },
  };
}

export function generateMetadata(locale: string): Metadata {
  const isEs = locale === 'es';
  const { personal, summary } = cvData;
  const title = `${personal.fullName} | ${isEs ? personal.title.es : personal.title.en}`;
  const description = isEs ? summary.es : summary.en;

  return {
    ...buildPageMetadata({ locale, path: '', title, description, type: 'profile' }),
    keywords: [
      'Samuel David Arenas Pareja',
      'Senior Full-Stack Engineer',
      'Full Stack Developer',
      'React',
      'NestJS',
      'Ruby on Rails',
      'Python',
      'Apache Kafka',
      'Colombia',
      'Remote Engineer',
      'Accessibility',
    ],
    authors: [{ name: personal.fullName, url: personal.linkedin }],
    creator: personal.fullName,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateProjectsMetadata(locale: string): Metadata {
  const isEs = locale === 'es';
  const { fullName } = cvData.personal;
  const title = `${isEs ? 'Proyectos' : 'Projects'} | ${fullName}`;
  const description = isEs
    ? `Proyectos de ${fullName}: Procore (a través de FullStack Labs), DataHome, universidad y personales.`
    : `Projects by ${fullName}: Procore (through FullStack Labs), DataHome, university, and personal work.`;

  return buildPageMetadata({ locale, path: '/projects', title, description, type: 'website' });
}

/**
 * Metadata for the hidden /impact page. It is shared by URL only, so search
 * engines must not index it or follow its links.
 */
export function generateImpactMetadata(locale: string): Metadata {
  const isEs = locale === 'es';
  const { fullName } = cvData.personal;
  const title = `${isEs ? 'Impacto' : 'Impact'} | ${fullName}`;
  const description = isEs
    ? 'Mi trabajo en números: pull requests, revisiones y tickets de Jira por año.'
    : 'My work in numbers: pull requests, reviews and Jira tickets per year.';

  return {
    ...buildPageMetadata({ locale, path: '/impact', title, description, type: 'website' }),
    robots: {
      index: false,
      follow: false,
    },
  };
}
