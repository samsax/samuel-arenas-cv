import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/metadata';
import { routing } from '@/i18n/routing';

/** Locale-relative paths of every public page ('' is the CV). */
const PAGES = ['', '/projects'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, `${BASE_URL}/${locale}${page}`]),
    );

    return routing.locales.map((locale) => ({
      url: `${BASE_URL}/${locale}${page}`,
      alternates: { languages },
    }));
  });
}
