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

/**
 * Rounds down to `decimals` decimals. toPrecision drops float noise first,
 * such as 0.29 * 100 = 28.999999999999996.
 */
function floorToDecimals(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.floor(Number((value * factor).toPrecision(12))) / factor;
}

/**
 * Formats a fraction as a percent in the page locale (0.42 is "42%" in en, "42 %" in es).
 * Rounded down to `decimals` decimals so it never overstates (0.4299 is "42%").
 */
export function formatPercent(value: number, locale: string, decimals = 0): string {
  const floored = floorToDecimals(value * 100, decimals) / 100;
  return new Intl.NumberFormat(LOCALE_TAGS[locale] ?? LOCALE_TAGS.en, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(floored);
}

/** Formats a number with exactly `decimals` decimals, rounded down so it never overstates (1.82 is "1.8"). */
export function formatDecimal(value: number, locale: string, decimals: number): string {
  return new Intl.NumberFormat(LOCALE_TAGS[locale] ?? LOCALE_TAGS.en, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(floorToDecimals(value, decimals));
}
