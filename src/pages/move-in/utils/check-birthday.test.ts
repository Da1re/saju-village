import { describe, expect, it } from 'vitest';
import { checkBirthday } from './check-birthday';

const TODAY = { year: 2026, month: 12, day: 29 };

describe('checkBirthday', () => {
  it.each([
    { label: '월 빈 값', month: '', day: '14' },
    { label: '일 빈 값', month: '3', day: '' },
    { label: '월 0', month: '0', day: '14' },
    { label: '일 00', month: '3', day: '00' },
  ])('$label 은 date-empty', ({ month, day }) => {
    expect(checkBirthday({ year: '1998', month, day }, TODAY)).toBe('date-empty');
  });

  it('달력에 없는 날짜는 not-exist', () => {
    expect(checkBirthday({ year: '2023', month: '02', day: '29' }, TODAY)).toBe('not-exist');
  });

  it('오늘은 통과', () => {
    expect(checkBirthday({ year: '2026', month: '12', day: '29' }, TODAY)).toBeNull();
  });

  it('내일은 future', () => {
    expect(checkBirthday({ year: '2026', month: '12', day: '30' }, TODAY)).toBe('future');
  });

  it('앞자리 0 이 붙어도 통과', () => {
    expect(checkBirthday({ year: '1998', month: '02', day: '09' }, TODAY)).toBeNull();
  });
});
