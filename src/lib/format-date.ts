const LOCALE_TAGS: Record<string, string> = {
  en: 'en-US',
  es: 'es-CO',
};

/**
 * Formats an ISO year-month (`2024-04`) as a month and year in the page locale:
 * `short` ("Apr 2024") for dates and ranges, `long` ("April 2024") inside sentences.
 */
export function formatMonthYear(isoMonth: string, locale: string, style: 'short' | 'long' = 'short'): string {
  const [year, month] = isoMonth.split('-').map(Number);

  return new Intl.DateTimeFormat(LOCALE_TAGS[locale] ?? LOCALE_TAGS.en, {
    month: style,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}
