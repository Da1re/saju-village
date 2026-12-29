import { describe, expect, it } from 'vitest';
import { isExistingDate, toJulianDayNumber } from './calendar';

describe('toJulianDayNumber', () => {
  it('1970-01-01 은 2440588', () => {
    expect(toJulianDayNumber({ year: 1970, month: 1, day: 1 })).toBe(2440588);
  });

  it('연말에서 새해로 넘어가면 1 늘어난다', () => {
    const lastDay = toJulianDayNumber({ year: 2023, month: 12, day: 31 });
    const firstDay = toJulianDayNumber({ year: 2024, month: 1, day: 1 });

    expect(firstDay - lastDay).toBe(1);
  });

  it('윤년 2월 29일 다음 날은 3월 1일', () => {
    const leapDay = toJulianDayNumber({ year: 2024, month: 2, day: 29 });
    const marchFirst = toJulianDayNumber({ year: 2024, month: 3, day: 1 });

    expect(marchFirst - leapDay).toBe(1);
  });

  it('윤년은 1월 1일부터 12월 31일까지 365 차이', () => {
    const first = toJulianDayNumber({ year: 2024, month: 1, day: 1 });
    const last = toJulianDayNumber({ year: 2024, month: 12, day: 31 });

    expect(last - first).toBe(365);
  });
});

describe('isExistingDate', () => {
  it.each([
    { year: 2024, month: 2, day: 29 },
    { year: 2000, month: 2, day: 29 },
    { year: 2024, month: 12, day: 31 },
  ])('$year-$month-$day 은 있는 날짜', (date) => {
    expect(isExistingDate(date)).toBe(true);
  });

  it.each([
    { year: 2024, month: 2, day: 30 },
    { year: 2023, month: 2, day: 29 },
    { year: 1900, month: 2, day: 29 },
    { year: 2024, month: 4, day: 31 },
    { year: 2024, month: 13, day: 1 },
    { year: 2024, month: 0, day: 1 },
    { year: 2024, month: 1, day: 0 },
    { year: 2024, month: 1, day: 1.5 },
    { year: Number.NaN, month: 1, day: 1 },
  ])('$year-$month-$day 은 없는 날짜', (date) => {
    expect(isExistingDate(date)).toBe(false);
  });
});
