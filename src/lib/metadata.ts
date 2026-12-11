import type { Metadata } from 'next';
import { cvData } from '@/data/cv-data';

export const BASE_URL = 'https://samuel-arenas-cv.vercel.app';

export function generateMetadata(locale: string): Metadata {
  const isEs = locale === 'es';
  const { personal, summary } = cvData;
  const title = `${personal.fullName} | ${isEs ? personal.title.es : personal.title.en}`;
  const description = isEs ? summary.es : summary.en;

  return {
    title,
    description,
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
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${locale}`,
      siteName: `${personal.fullName} — CV`,
      locale: isEs ? 'es_CO' : 'en_US',
      type: 'profile',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        en: `${BASE_URL}/en`,
        es: `${BASE_URL}/es`,
      },
    },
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
  const url = `${BASE_URL}/${locale}/projects`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: `${fullName} — CV`,
      locale: isEs ? 'es_CO' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE_URL}/en/projects`,
        es: `${BASE_URL}/es/projects`,
      },
    },
  };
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
  const url = `${BASE_URL}/${locale}/impact`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: `${fullName} — CV`,
      locale: isEs ? 'es_CO' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE_URL}/en/impact`,
        es: `${BASE_URL}/es/impact`,
      },
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}
