// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { impact } from '@/data/impact';
import { findForbiddenTerms } from '@/test/public-copy';
import ImpactPage, { generateMetadata } from './page';

vi.mock('next-intl/server', () => ({ setRequestLocale: vi.fn() }));

afterEach(cleanup);

async function renderPage(locale: string) {
  return render(await ImpactPage({ params: Promise.resolve({ locale }) }));
}

describe('impact page', () => {
  it('renders the English headings, stats and highlights', async () => {
    const { container } = await renderPage('en');
    expect(screen.getByRole('heading', { level: 1, name: 'Impact' })).toBeTruthy();
    for (const name of ['Totals', 'Per year', 'Key results']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy();
    }
    expect(screen.getByText('570+')).toBeTruthy();
    expect(screen.getByText('1,000+')).toBeTruthy();
    expect(screen.getByText('600+')).toBeTruthy();
    for (const highlight of impact.highlights) expect(screen.getByText(highlight.en)).toBeTruthy();
    expect(container.textContent).toContain('Jan 2022 – Dec 2026');
  });

  it('renders the Spanish version', async () => {
    await renderPage('es');
    expect(screen.getByRole('heading', { level: 1, name: 'Impacto' })).toBeTruthy();
    expect(screen.getByText('1000+')).toBeTruthy();
    for (const highlight of impact.highlights) expect(screen.getByText(highlight.es)).toBeTruthy();
  });

  it('describes every chart to screen readers with all its values', async () => {
    await renderPage('en');
    const charts = screen.getAllByRole('img');
    expect(charts).toHaveLength(impact.series.length);
    expect(charts[0].getAttribute('aria-label')).toBe(
      'Merged pull requests per year: 2022: 68, 2023: 194, 2024: 116, 2025: 94, 2026: 105',
    );
  });

  it('lists every per-year value in the table view', async () => {
    await renderPage('en');
    const table = screen.getByRole('table', { hidden: true });
    const rows = within(table).getAllByRole('row', { hidden: true });
    expect(rows).toHaveLength(1 + impact.series[0].perYear.length);
    expect(rows[2].textContent).toBe('2023194230170');
  });

  it('has no links to other pages', async () => {
    const { container } = await renderPage('en');
    expect(container.querySelectorAll('a')).toHaveLength(0);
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
