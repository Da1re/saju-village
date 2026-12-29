import { describe, expect, it } from 'vitest';
import { toCalendarDate } from './to-calendar-date';

describe('toCalendarDate', () => {
  it('입력 문자열을 숫자로 바꾼다', () => {
    expect(toCalendarDate({ year: '1998', month: '03', day: '14' })).toEqual({
      year: 1998,
      month: 3,
      day: 14,
    });
  });
});
