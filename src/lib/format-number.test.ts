import { describe, expect, it } from 'vitest';
import { formatCount, formatDecimal, formatPercent, formatStat } from './format-number';

describe('formatCount', () => {
  it('groups thousands with a comma in English', () => {
    expect(formatCount(1052, 'en')).toBe('1,052');
  });

  it('leaves 4-digit numbers ungrouped in Spanish, like the CV', () => {
    expect(formatCount(1052, 'es')).toBe('1052');
    expect(formatCount(10500, 'es')).toBe('10.500');
  });

  it('falls back to English for an unknown locale', () => {
    expect(formatCount(1052, 'fr')).toBe('1,052');
  });
});

describe('formatStat', () => {
  it('rounds down and adds a plus sign', () => {
    expect(formatStat(577, 'en', 10)).toBe('570+');
    expect(formatStat(1052, 'en', 1000)).toBe('1,000+');
    expect(formatStat(1052, 'es', 1000)).toBe('1000+');
  });

  it('shows the exact value without a rounding step', () => {
    expect(formatStat(47, 'en')).toBe('47');
  });
});

describe('formatPercent', () => {
  it('formats a fraction as a percent in English', () => {
    expect(formatPercent(0.42, 'en')).toBe('42%');
  });

  it('puts a non-breaking space before the percent sign in Spanish', () => {
    expect(formatPercent(0.42, 'es')).toBe('42\u00a0%');
  });

  it('rounds down so it never overstates', () => {
    expect(formatPercent(0.4299, 'en')).toBe('42%');
  });

  it('does not lose a point to float noise (0.29 is 29%)', () => {
    expect(formatPercent(0.29, 'en')).toBe('29%');
  });

  it('keeps the requested decimals, rounded down', () => {
    expect(formatPercent(0.4256, 'en', 1)).toBe('42.5%');
    expect(formatPercent(0.5, 'en', 2)).toBe('50.00%');
  });

  it('falls back to English for an unknown locale', () => {
    expect(formatPercent(0.42, 'fr')).toBe('42%');
  });
});

describe('formatDecimal', () => {
  it('rounds down to the given decimals', () => {
    expect(formatDecimal(1052 / 577, 'en', 1)).toBe('1.8');
    expect(formatDecimal(1.89, 'en', 1)).toBe('1.8');
  });

  it('uses a decimal comma in Spanish', () => {
    expect(formatDecimal(1052 / 577, 'es', 1)).toBe('1,8');
  });

  it('keeps a trailing zero', () => {
    expect(formatDecimal(2, 'en', 1)).toBe('2.0');
  });

  it('does not lose a digit to float noise (0.29 is 0.29)', () => {
    expect(formatDecimal(0.29, 'en', 2)).toBe('0.29');
  });
});
