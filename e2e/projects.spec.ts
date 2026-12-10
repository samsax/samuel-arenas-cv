import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { projects } from '../src/data/projects';

for (const locale of ['en', 'es'] as const) {
  test.describe(`${locale} projects page`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/projects`);
    });

    test('lists every project under one level-one heading', async ({ page }) => {
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(locale === 'en' ? 'Projects' : 'Proyectos');
      await expect(page.locator('main article')).toHaveCount(projects.length);
    });

    test('marks Projects as the current page and links back to the CV', async ({ page }) => {
      const nav = page.getByRole('navigation');
      await expect(nav.getByRole('link', { name: locale === 'en' ? 'Projects' : 'Proyectos' })).toHaveAttribute(
        'aria-current',
        'page',
      );
      await nav.getByRole('link', { name: 'CV', exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}$`));
    });

    test('does not show the Print button, which only covers the CV', async ({ page }) => {
      await expect(page.getByRole('navigation').getByRole('button', { name: /Print|Imprimir/ })).toHaveCount(0);
    });

    test('the language switch stays on the projects page', async ({ page }) => {
      await page.getByRole('link', { name: locale === 'en' ? 'Cambiar a Español' : 'Switch to English' }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale === 'en' ? 'es' : 'en'}/projects$`));
    });

    test('has no serious or critical WCAG 2.1 AA violations', async ({ page }) => {
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(
        blocking.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
      ).toEqual([]);
    });

    test('fits the viewport without horizontal scrolling', async ({ page }) => {
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });

    test('canonical URL points to this page', async ({ page }) => {
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://samuel-arenas-cv.vercel.app/${locale}/projects`,
      );
    });
  });
}
