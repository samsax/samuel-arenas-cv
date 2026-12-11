// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { cvData } from '@/data/cv-data';
import { impact } from '@/data/impact';
import { findForbiddenTerms } from '@/test/public-copy';
import ImpactPage, { generateMetadata } from './page';

vi.mock('next-intl/server', () => ({ setRequestLocale: vi.fn() }));

afterEach(cleanup);

async function renderPage(locale: string) {
  return render(await ImpactPage({ params: Promise.resolve({ locale }) }));
}

describe('impact page', () => {
  it('leads with the customer outcome', async () => {
    await renderPage('en');
    expect(screen.getByText('80%+')).toBeTruthy();
    expect(screen.getByText(impact.hero.label.en)).toBeTruthy();
  });

  it('renders the English headings, stats and highlights', async () => {
    const { container } = await renderPage('en');
    expect(screen.getByRole('heading', { level: 1, name: 'Impact' })).toBeTruthy();
    for (const name of ['Totals', 'Per year', 'Key results']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy();
    }
    expect(screen.getByText('570+')).toBeTruthy();
    expect(screen.getByText('1,000+')).toBeTruthy();
    expect(screen.getByText('1.8')).toBeTruthy();
    expect(screen.queryByText('600+')).toBeNull();
    for (const highlight of impact.highlights) expect(screen.getByText(highlight.en)).toBeTruthy();
    expect(container.textContent).toContain('Jan 2022 – Dec 2026');
  });

  it('renders the Spanish version', async () => {
    await renderPage('es');
    expect(screen.getByRole('heading', { level: 1, name: 'Impacto' })).toBeTruthy();
    expect(screen.getByText('1000+')).toBeTruthy();
    expect(screen.getByText('1,8')).toBeTruthy();
    expect(screen.getByText('80 %+')).toBeTruthy();
    for (const highlight of impact.highlights) expect(screen.getByText(highlight.es)).toBeTruthy();
  });

  it('charts reviews and merged pull requests, with values and milestones for screen readers', async () => {
    await renderPage('en');
    const charts = screen.getAllByRole('img');
    expect(charts.map((chart) => chart.getAttribute('aria-label'))).toEqual([
      'Pull requests reviewed per year: 2022: 74, 2023: 230, 2024: 339 (Promoted to senior), 2025: 244 (Joined the home team), 2026: 165',
      'Merged pull requests per year: 2022: 68, 2023: 194, 2024: 116, 2025: 94, 2026: 105',
    ]);
  });

  it('explains the 2023 peak in merged pull requests under its chart', async () => {
    await renderPage('en');
    const note = impact.series.find((series) => series.id === 'merged-prs')!.note!;
    expect(screen.getByText(note.en)).toBeTruthy();
  });

  it('lists every per-year value in the table view', async () => {
    await renderPage('en');
    const table = screen.getByRole('table', { hidden: true });
    const rows = within(table).getAllByRole('row', { hidden: true });
    expect(rows).toHaveLength(1 + impact.series[0].perYear.length);
    expect(rows[0].textContent).toBe('YearPull requests reviewedMerged pull requestsJira tickets resolved');
    expect(rows[2].textContent).toBe('2023230194170');
  });

  it.each([
    ['en', 'Read my CV', 'email me'],
    ['es', 'Lee mi CV', 'escríbeme'],
  ])('ends with a way to reach me (%s)', async (locale, cvLink, emailLink) => {
    const { container } = await renderPage(locale);
    expect(screen.getByRole('link', { name: cvLink }).getAttribute('href')).toBe(`/${locale}`);
    expect(screen.getByRole('link', { name: emailLink }).getAttribute('href')).toBe(
      `mailto:${cvData.personal.email}`,
    );
    expect(container.querySelectorAll('a')).toHaveLength(2);
  });

  it.each(['en', 'es'])('contains no forbidden public terms (%s)', async (locale) => {
    const { container } = await renderPage(locale);
    expect(findForbiddenTerms(container.textContent ?? '')).toEqual([]);
  });

  it('adds no page metadata for an unknown locale', async () => {
    expect(await generateMetadata({ params: Promise.resolve({ locale: 'foo' }) })).toEqual({});
  });

  it('is not indexed by search engines', async () => {
    const meta = await generateMetadata({ params: Promise.resolve({ locale: 'en' }) });
    expect(meta.robots).toEqual({ index: false, follow: false });
  });
});
