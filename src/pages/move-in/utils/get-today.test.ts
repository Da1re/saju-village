import { describe, expect, it } from 'vitest';
import { getToday } from './get-today';

describe('getToday', () => {
  // UTC 게터를 쓰면 시간대에 따라 하루 밀리므로 자정 직전으로 확인한다
  it('로컬 자정 직전도 그날로 본다', () => {
    expect(getToday(new Date(2026, 11, 31, 23, 59))).toEqual({ year: 2026, month: 12, day: 31 });
  });
});
