import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const locale of ['en', 'es'] as const) {
  test.describe(`${locale} impact page`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/${locale}/impact`);
    });

    test('loads with its heading, outcome, stats and two charts', async ({ page }) => {
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(locale === 'en' ? 'Impact' : 'Impacto');
      await expect(page.getByText(locale === 'en' ? '80%+' : '80 %+', { exact: true })).toBeVisible();
      await expect(page.getByText(locale === 'en' ? '1,000+' : '1000+')).toBeVisible();
      await expect(page.getByRole('img')).toHaveCount(2);
    });

    test('the CV link at the bottom opens the CV in the same language', async ({ page }) => {
      await page.getByRole('link', { name: locale === 'en' ? 'Read my CV' : 'Lee mi CV' }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}$`));
    });

    test('tells search engines not to index it', async ({ page }) => {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://samuel-arenas-cv.vercel.app/${locale}/impact`,
      );
    });

    test('has no serious or critical WCAG 2.1 AA violations', async ({ page }) => {
      await page.getByText(locale === 'en' ? 'Show the numbers as a table' : 'Ver los números en una tabla').click();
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

    test('the language switch keeps the reader on the impact page', async ({ page }) => {
      const other = locale === 'en' ? 'es' : 'en';
      await page.getByRole('link', { name: locale === 'en' ? 'Cambiar a Español' : 'Switch to English' }).click();
      await expect(page).toHaveURL(new RegExp(`/${other}/impact$`));
    });
  });
}

test('no other page links to the hidden impact page', async ({ page }) => {
  for (const path of ['/en', '/es', '/en/projects', '/es/projects']) {
    await page.goto(path);
    await expect(page.locator('a[href*="/impact"]')).toHaveCount(0);
  }
});
