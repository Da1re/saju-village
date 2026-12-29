import { describe, expect, it } from 'vitest';
import { STEM_IDS } from '../constants';
import { getIlgan } from './get-ilgan';

const TODAY = { year: 2026, month: 12, day: 29 };

describe('getIlgan', () => {
  // docs/product.md 3절 표
  it.each([
    { label: '2024-01-01 갑자', birth: { year: 2024, month: 1, day: 1 }, stem: 'gap' },
    { label: '2024-02-10 갑진', birth: { year: 2024, month: 2, day: 10 }, stem: 'gap' },
    { label: '2024-12-31 기사', birth: { year: 2024, month: 12, day: 31 }, stem: 'gi' },
    { label: '2000-01-01 무오', birth: { year: 2000, month: 1, day: 1 }, stem: 'mu' },
  ])('$label', ({ birth, stem }) => {
    expect(getIlgan(birth, TODAY)).toEqual({ ok: true, stem });
  });

  it('하루씩 지나면 갑부터 계까지 차례로 돈다', () => {
    const stems = STEM_IDS.map((_, index) => {
      const result = getIlgan({ year: 2024, month: 1, day: 1 + index }, TODAY);
      return result.ok && result.stem;
    });

    // STEM_IDS 와 비교하면 상수 순서가 틀려도 통과하므로 기대값은 product.md 순서를 직접 적는다
    expect(stems).toEqual(['gap', 'eul', 'byeong', 'jeong', 'mu', 'gi', 'gyeong', 'sin', 'im', 'gye']);
  });

  it('달력에 없는 날짜', () => {
    expect(getIlgan({ year: 2024, month: 2, day: 30 }, TODAY)).toEqual({
      ok: false,
      error: 'not-exist',
    });
    expect(getIlgan({ year: 2023, month: 2, day: 29 }, TODAY)).toEqual({
      ok: false,
      error: 'not-exist',
    });
  });

  it('1900년 이전', () => {
    expect(getIlgan({ year: 1899, month: 12, day: 31 }, TODAY)).toEqual({
      ok: false,
      error: 'before-1900',
    });
    expect(getIlgan({ year: 1900, month: 1, day: 1 }, TODAY).ok).toBe(true);
  });

  it('미래 날짜', () => {
    expect(getIlgan({ year: 2026, month: 12, day: 30 }, TODAY)).toEqual({
      ok: false,
      error: 'future',
    });
    expect(getIlgan({ year: 2027, month: 1, day: 1 }, TODAY)).toEqual({
      ok: false,
      error: 'future',
    });
    expect(getIlgan(TODAY, TODAY).ok).toBe(true);
  });

  it('없는 날짜는 다른 검사보다 먼저 걸린다', () => {
    expect(getIlgan({ year: 1899, month: 2, day: 30 }, TODAY)).toEqual({
      ok: false,
      error: 'not-exist',
    });
    expect(getIlgan({ year: 2030, month: 2, day: 30 }, TODAY)).toEqual({
      ok: false,
      error: 'not-exist',
    });
  });
});
