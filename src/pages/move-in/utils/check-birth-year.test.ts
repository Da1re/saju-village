import { describe, expect, it } from 'vitest';
import { checkBirthYear } from './check-birth-year';

const TODAY = { year: 2026, month: 12, day: 29 };

describe('checkBirthYear', () => {
  it.each(['', '02', '1899'])('"%s" 는 before-1900', (year) => {
    expect(checkBirthYear(year, TODAY)).toBe('before-1900');
  });

  it.each(['1900', '2026'])('"%s" 는 통과', (year) => {
    expect(checkBirthYear(year, TODAY)).toBeNull();
  });

  it('내년은 year-future', () => {
    expect(checkBirthYear('2027', TODAY)).toBe('year-future');
  });
});
