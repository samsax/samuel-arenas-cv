import { describe, expect, it } from 'vitest';
import { BASE_URL } from '@/lib/metadata';
import sitemap from './sitemap';

describe('sitemap', () => {
  const entries = sitemap();

  it('lists the CV and projects pages in English and Spanish', () => {
    expect(entries.map((entry) => entry.url)).toEqual([
      `${BASE_URL}/en`,
      `${BASE_URL}/es`,
      `${BASE_URL}/en/projects`,
      `${BASE_URL}/es/projects`,
    ]);
  });

  it('declares both languages of the same page as alternates', () => {
    for (const entry of entries) {
      const page = entry.url.replace(/^.*\/(en|es)/, '');
      expect(entry.alternates?.languages).toEqual({
        en: `${BASE_URL}/en${page}`,
        es: `${BASE_URL}/es${page}`,
      });
    }
  });

  it('does not list the hidden impact page', () => {
    expect(entries.map((entry) => entry.url).join(' ')).not.toContain('/impact');
  });

  it('does not list the root path, which only redirects', () => {
    expect(entries.map((entry) => entry.url)).not.toContain(`${BASE_URL}/`);
  });
});
