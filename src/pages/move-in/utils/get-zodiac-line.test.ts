import { describe, expect, it } from 'vitest';
import { WINTER_LINE, ZODIAC_LINES } from '../constants';
import { getZodiacLine } from './get-zodiac-line';

describe('getZodiacLine', () => {
  it.each([
    { year: 1900, index: 0 },
    { year: 1984, index: 0 },
    { year: 1998, index: 2 },
    { year: 2024, index: 4 },
    { year: 2026, index: 6 },
  ])('$year 년 3월생은 ZODIAC_LINES[$index]', ({ year, index }) => {
    expect(getZodiacLine({ year, month: 3, day: 1 })).toBe(ZODIAC_LINES[index]);
  });

  it.each([
    { month: 1, day: 1 },
    { month: 2, day: 20 },
  ])('$month월 $day일 생은 띠를 말하지 않는다', ({ month, day }) => {
    expect(getZodiacLine({ year: 2000, month, day })).toBe(WINTER_LINE);
  });

  it.each([
    { month: 2, day: 21 },
    { month: 12, day: 31 },
  ])('$month월 $day일 생은 띠를 말한다', ({ month, day }) => {
    expect(getZodiacLine({ year: 2000, month, day })).toBe(ZODIAC_LINES[4]);
  });
});
