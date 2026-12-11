import { describe, expect, it } from 'vitest';
import { cvData } from './cv-data';
import { homeTeamSince, impact, impactStart, jiraTicketsByTeam, seriesTotal } from './impact';
import { collectStrings, findForbiddenTerms } from '@/test/public-copy';

const fullStackLabs = cvData.experience.find((item) => item.id === 'fullstack-labs')!;
const cvText = cvData.experience.flatMap((item) => item.achievements.en).join(' ');

describe('impact data', () => {
  it('starts when the Procore work started on the CV', () => {
    expect(impactStart).toBe(fullStackLabs.roles.at(-1)!.startDate);
  });

  it('has a valid collection date', () => {
    expect(impact.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('computes the totals from the per-year counts', () => {
    expect(seriesTotal('merged-prs')).toBe(577);
    expect(seriesTotal('reviews')).toBe(1052);
    expect(seriesTotal('jira-tickets')).toBe(604);
    expect(() => seriesTotal('nope')).toThrow('No impact series with id "nope"');
  });

  it('splits every Jira ticket between the two teams', () => {
    expect(jiraTicketsByTeam.onboarding + jiraTicketsByTeam.home).toBe(seriesTotal('jira-tickets'));
    const highlight = impact.highlights.find((item) => item.en.startsWith('Resolved'))!;
    expect(highlight.en).toContain(`${jiraTicketsByTeam.onboarding} Jira tickets on the onboarding team`);
    expect(highlight.en).toContain(`${jiraTicketsByTeam.home} on the home team`);
  });

  it('shows the reviews per merged pull request ratio', () => {
    const ratio = impact.stats.find((stat) => stat.id === 'review-ratio')!;
    expect(ratio.value).toBeCloseTo(1052 / 577);
    expect(ratio.decimals).toBe(1);
  });

  it('has unique stat and series ids', () => {
    for (const ids of [impact.stats.map((stat) => stat.id), impact.series.map((series) => series.id)]) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('uses the same consecutive years in every series', () => {
    const years = impact.series[0].perYear.map((point) => point.year);
    for (let i = 1; i < years.length; i += 1) expect(years[i]).toBe(years[i - 1] + 1);
    for (const series of impact.series) {
      expect(series.perYear.map((point) => point.year)).toEqual(years);
    }
  });

  it('places every milestone on a year the series has', () => {
    for (const series of impact.series) {
      const years = series.perYear.map((point) => point.year);
      for (const milestone of series.milestones ?? []) expect(years).toContain(milestone.year);
    }
  });

  it('dates the milestones the way the CV does', () => {
    const milestones = impact.series.find((series) => series.id === 'reviews')!.milestones!;
    expect(milestones.map((milestone) => milestone.year)).toEqual([
      Number(fullStackLabs.roles[0].startDate.slice(0, 4)),
      Number(homeTeamSince.slice(0, 4)),
    ]);
    expect(fullStackLabs.overview!.en).toContain('Home team (since June 2025)');
    expect(homeTeamSince).toBe('2025-06');
  });

  it('charts the reviews and merged pull requests, and keeps Jira tickets in the table only', () => {
    expect(impact.series.filter((series) => series.charted).map((series) => series.id)).toEqual([
      'reviews',
      'merged-prs',
    ]);
  });

  it('only rounds stats down to a step no bigger than the value', () => {
    for (const stat of impact.stats) {
      if (stat.roundDownTo) expect(stat.roundDownTo).toBeLessThanOrEqual(stat.value);
    }
  });

  it('matches the numbers already on the CV', () => {
    expect(impact.hero.value.en).toBe('80%+');
    expect(cvText).toContain('Over 80% of paying customers have since turned both legacy pages off');
    expect(cvText).toContain('Reviewed 1,000+');
    expect(cvText).toContain('330+ on home since June 2025');
    expect(cvText).toContain('SLOs to four services');
  });

  it('does not count bugs, which could read as bugs in my own work', () => {
    expect(collectStrings(impact).join(' ')).not.toMatch(/\bbugs?\b|errores/i);
  });

  it('has English and Spanish text everywhere', () => {
    const texts = [
      impact.hero.value,
      impact.hero.label,
      ...impact.stats.map((stat) => stat.label),
      ...impact.series.flatMap((series) => [
        series.title,
        ...(series.milestones ?? []).map((milestone) => milestone.label),
        ...(series.note ? [series.note] : []),
      ]),
      ...impact.highlights,
    ];
    for (const text of texts) {
      expect(text.en.trim()).not.toBe('');
      expect(text.es.trim()).not.toBe('');
    }
  });

  it('writes dates out in full inside sentences', () => {
    const highlights = impact.highlights.map((highlight) => highlight.en).join(' ');
    expect(highlights).toContain('April 2024');
    expect(highlights).not.toMatch(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}/);
  });

  it('contains no forbidden public terms', () => {
    expect(findForbiddenTerms(collectStrings(impact).join('\n'))).toEqual([]);
  });
});
