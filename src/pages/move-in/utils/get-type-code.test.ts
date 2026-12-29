import { describe, expect, it } from 'vitest';
import { getTypeCode, isTypeCode } from './get-type-code';

describe('getTypeCode', () => {
  it('네 글자가 16개 유형 중 하나면 그 유형', () => {
    expect(getTypeCode(['E', 'N', 'F', 'P'])).toBe('ENFP');
  });

  it('빈 칸이 있으면 null', () => {
    expect(getTypeCode(['E', '', 'F', 'P'])).toBeNull();
  });

  it('없는 글자가 섞이면 null', () => {
    expect(getTypeCode(['X', 'N', 'F', 'P'])).toBeNull();
  });
});

describe('isTypeCode', () => {
  it('16개 유형만 참', () => {
    expect(isTypeCode('ISTJ')).toBe(true);
    expect(isTypeCode('ISTX')).toBe(false);
    expect(isTypeCode('')).toBe(false);
  });
});
