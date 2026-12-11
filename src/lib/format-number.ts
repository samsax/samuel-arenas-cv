// `es` (not `es-CO`) follows the RAE rule the CV uses: no separator in 4-digit numbers (1000, 10.000).
const LOCALE_TAGS: Record<string, string> = {
  en: 'en-US',
  es: 'es',
};

/** Formats a count in the page locale. */
export function formatCount(value: number, locale: string): string {
  return new Intl.NumberFormat(LOCALE_TAGS[locale] ?? LOCALE_TAGS.en).format(value);
}

/**
 * Formats a count rounded down to a multiple of `roundDownTo`, with a "+" (577 with 10 is "570+").
 * Without `roundDownTo`, formats the exact value.
 */
export function formatStat(value: number, locale: string, roundDownTo?: number): string {
  if (!roundDownTo) return formatCount(value, locale);
  return `${formatCount(Math.floor(value / roundDownTo) * roundDownTo, locale)}+`;
}

/** Formats a number with exactly `decimals` decimals, rounded down so it never overstates (1.82 is "1.8"). */
export function formatDecimal(value: number, locale: string, decimals: number): string {
  const factor = 10 ** decimals;
  return new Intl.NumberFormat(LOCALE_TAGS[locale] ?? LOCALE_TAGS.en, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Math.floor(value * factor) / factor);
}
