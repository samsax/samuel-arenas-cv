import { describe, expect, it } from 'vitest';
import { cvData } from './cv-data';
import { impact, impactStart } from './impact';
import { collectStrings, findForbiddenTerms } from '@/test/public-copy';

describe('impact data', () => {
  it('starts when the Procore work started on the CV', () => {
    const fullStackLabs = cvData.experience.find((item) => item.company.en === 'FullStack Labs')!;
    expect(impactStart).toBe(fullStackLabs.roles.at(-1)!.startDate);
  });

  it('has a valid collection date', () => {
    expect(impact.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('has unique stat ids', () => {
    const ids = impact.stats.map((stat) => stat.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(impact.series.map((series) => [series.id, series] as const))(
    'per-year counts of "%s" add up to its total',
    (id, series) => {
      const stat = impact.stats.find((item) => item.id === id);
      expect(stat, `no stat with id "${id}"`).toBeDefined();
      const sum = series.perYear.reduce((total, point) => total + point.value, 0);
      expect(sum).toBe(stat!.value);
    },
  );

  it('uses the same consecutive years in every series', () => {
    const years = impact.series[0].perYear.map((point) => point.year);
    for (let i = 1; i < years.length; i += 1) expect(years[i]).toBe(years[i - 1] + 1);
    for (const series of impact.series) {
      expect(series.perYear.map((point) => point.year)).toEqual(years);
    }
  });

  it('only rounds stats down to a step no bigger than the value', () => {
    for (const stat of impact.stats) {
      if (stat.roundDownTo) expect(stat.roundDownTo).toBeLessThanOrEqual(stat.value);
    }
  });

  it('matches the numbers already on the CV', () => {
    const cvText = cvData.experience.flatMap((item) => item.achievements.en).join(' ');
    expect(cvText).toContain('Over 80% of paying customers');
    expect(cvText).toContain('Reviewed 1,000+');
    expect(cvText).toContain('330+ on home since June 2025');
    expect(cvText).toContain('SLOs to four services');
    const reviews = impact.stats.find((stat) => stat.id === 'reviews')!;
    expect(reviews.value).toBeGreaterThanOrEqual(1000);
  });

  it('has English and Spanish text everywhere', () => {
    const texts = [
      ...impact.stats.map((stat) => stat.label),
      ...impact.series.map((series) => series.title),
      ...impact.highlights,
    ];
    for (const text of texts) {
      expect(text.en.trim()).not.toBe('');
      expect(text.es.trim()).not.toBe('');
    }
  });

  it('contains no forbidden public terms', () => {
    expect(findForbiddenTerms(collectStrings(impact).join('\n'))).toEqual([]);
  });
});
