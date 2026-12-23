import { describe, expect, it } from 'vitest';
import { cvData } from '@/data/cv-data';
import { findForbiddenTerms } from '@/test/public-copy';
import { BASE_URL, generateImpactMetadata, generateMetadata, generateProjectsMetadata } from './metadata';

describe('generateMetadata', () => {
  it('builds the English title, description and Open Graph locale', () => {
    const meta = generateMetadata('en');
    expect(meta.title).toBe('Samuel David Arenas Pareja | Senior Full-Stack Engineer');
    expect(meta.description).toBe(cvData.summary.en);
    expect(meta.openGraph).toMatchObject({ locale: 'en_US', url: `${BASE_URL}/en` });
  });

  it('builds the Spanish title, description and Open Graph locale', () => {
    const meta = generateMetadata('es');
    expect(meta.title).toBe('Samuel David Arenas Pareja | Ingeniero Full-Stack Senior');
    expect(meta.description).toBe(cvData.summary.es);
    expect(meta.openGraph).toMatchObject({ locale: 'es_CO', url: `${BASE_URL}/es` });
  });

  it.each(['en', 'es'])('sets a canonical URL and both language alternates (%s)', (locale) => {
    expect(generateMetadata(locale).alternates).toEqual({
      canonical: `${BASE_URL}/${locale}`,
      languages: { en: `${BASE_URL}/en`, es: `${BASE_URL}/es` },
    });
  });

  it('indexes the page', () => {
    expect(generateMetadata('en').robots).toEqual({ index: true, follow: true });
  });

  it('includes the core stack and leaves the client name out of the keywords', () => {
    const keywords = generateMetadata('en').keywords as string[];
    expect(keywords).toEqual(expect.arrayContaining(['React', 'NestJS', 'Ruby on Rails']));
    expect(keywords).not.toContain('Next.js');
    expect(keywords.join(' ')).not.toMatch(/procore/i);
  });

  it.each(['en', 'es'])('contains no forbidden public terms (%s)', (locale) => {
    expect(findForbiddenTerms(JSON.stringify(generateMetadata(locale)))).toEqual([]);
  });
});

describe('generateImpactMetadata', () => {
  it.each([
    ['en', 'Impact | Samuel David Arenas Pareja'],
    ['es', 'Impacto | Samuel David Arenas Pareja'],
  ])('builds the title (%s)', (locale, title) => {
    expect(generateImpactMetadata(locale).title).toBe(title);
  });

  it.each(['en', 'es'])('points the canonical URL and alternates at the impact page (%s)', (locale) => {
    expect(generateImpactMetadata(locale).alternates).toEqual({
      canonical: `${BASE_URL}/${locale}/impact`,
      languages: { en: `${BASE_URL}/en/impact`, es: `${BASE_URL}/es/impact` },
    });
  });

  it('keeps the hidden page out of search engines', () => {
    expect(generateImpactMetadata('en').robots).toEqual({ index: false, follow: false });
  });

  it.each(['en', 'es'])('contains no forbidden public terms (%s)', (locale) => {
    expect(findForbiddenTerms(JSON.stringify(generateImpactMetadata(locale)))).toEqual([]);
  });
});

describe.each([
  { page: 'cv', generate: generateMetadata, path: '', type: 'profile', robots: { index: true, follow: true } },
  { page: 'projects', generate: generateProjectsMetadata, path: '/projects', type: 'website', robots: undefined },
  { page: 'impact', generate: generateImpactMetadata, path: '/impact', type: 'website', robots: { index: false, follow: false } },
])('social and robots metadata ($page)', ({ generate, path, type, robots }) => {
  it.each([
    ['en', 'en_US'],
    ['es', 'es_CO'],
  ])('describes the page for Open Graph (%s)', (locale, ogLocale) => {
    const meta = generate(locale);
    expect(meta.openGraph).toEqual({
      title: meta.title,
      description: meta.description,
      url: `${BASE_URL}/${locale}${path}`,
      siteName: 'Samuel David Arenas Pareja — CV',
      locale: ogLocale,
      type,
    });
  });

  it.each(['en', 'es'])('uses a summary Twitter card (%s)', (locale) => {
    const meta = generate(locale);
    expect(meta.twitter).toEqual({ card: 'summary', title: meta.title, description: meta.description });
  });

  it.each(['en', 'es'])('sets the robots rule (%s)', (locale) => {
    expect(generate(locale).robots).toEqual(robots);
  });
});
