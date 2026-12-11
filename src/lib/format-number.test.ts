import { describe, expect, it } from 'vitest';
import { formatCount, formatDecimal, formatStat } from './format-number';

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
});
