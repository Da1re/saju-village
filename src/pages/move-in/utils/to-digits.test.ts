import { describe, expect, it } from 'vitest';
import { toDigits } from './to-digits';

describe('toDigits', () => {
  it.each([
    { value: '1998년', max: 4, expected: '1998' },
    { value: '１９９８', max: 4, expected: '1998' },
    { value: '19985', max: 4, expected: '1998' },
    { value: '3월', max: 2, expected: '3' },
  ])('$value → $expected', ({ value, max, expected }) => {
    expect(toDigits(value, max)).toBe(expected);
  });
});
