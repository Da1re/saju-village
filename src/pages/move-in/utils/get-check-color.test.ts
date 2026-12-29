import { describe, expect, it } from 'vitest';
import { getCheckColor } from './get-check-color';

describe('getCheckColor', () => {
  it('택시·신청서·도착은 기본 분홍', () => {
    expect(getCheckColor('ride', 'gap')).toBe('var(--color-check)');
    expect(getCheckColor('apply', 'gap')).toBe('var(--color-check)');
    expect(getCheckColor('arrive', 'gap')).toBe('var(--color-check)');
  });

  it('지도는 바다 바탕이 덮어서 기본 분홍', () => {
    expect(getCheckColor('map', 'gap')).toBe('var(--color-check)');
  });

  it('주민증은 고양이 체크 색', () => {
    expect(getCheckColor('card', 'gap')).toBe('#9ccc7c');
  });

  it('주민이 없으면 기본 분홍', () => {
    expect(getCheckColor('card', null)).toBe('var(--color-check)');
  });
});
