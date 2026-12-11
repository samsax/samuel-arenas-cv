import { describe, expect, it } from 'vitest';
import { BASE_URL } from '@/lib/metadata';
import { generateMetadata } from './page';

describe('projects page metadata', () => {
  it('adds no metadata for an unknown locale', async () => {
    expect(await generateMetadata({ params: Promise.resolve({ locale: 'foo' }) })).toEqual({});
  });

  it.each([
    ['en', 'Projects | Samuel David Arenas Pareja'],
    ['es', 'Proyectos | Samuel David Arenas Pareja'],
  ])('builds a canonical projects URL for "%s"', async (locale, title) => {
    const meta = await generateMetadata({ params: Promise.resolve({ locale }) });
    expect(meta.title).toBe(title);
    expect(meta.alternates?.canonical).toBe(`${BASE_URL}/${locale}/projects`);
    expect(meta.alternates?.languages).toEqual({
      en: `${BASE_URL}/en/projects`,
      es: `${BASE_URL}/es/projects`,
    });
  });
});
