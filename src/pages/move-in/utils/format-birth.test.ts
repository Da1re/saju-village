import { describe, expect, it } from 'vitest';
import { formatBirth } from './format-birth';
import { toCalendarDate } from './to-calendar-date';

describe('formatBirth', () => {
  it('앞자리 0 은 빼고 일진을 붙인다', () => {
    expect(formatBirth(toCalendarDate({ year: '2024', month: '02', day: '10' }))).toBe(
      '2024년 2월 10일, 갑진일',
    );
  });

  it('한 자리로 친 생일도 같은 날로 읽는다', () => {
    expect(formatBirth(toCalendarDate({ year: '2024', month: '2', day: '9' }))).toBe(
      '2024년 2월 9일, 계묘일',
    );
  });
});
