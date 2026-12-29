import { describe, expect, it } from 'vitest';
import { toTypeCode } from './to-type-code';

describe('toTypeCode', () => {
  it('네 칸이 다 차면 이어 붙인다', () => {
    expect(toTypeCode(['I', 'N', 'F', 'P'])).toBe('INFP');
  });

  it('한 칸이라도 비면 빈 문자열', () => {
    expect(toTypeCode(['I', '', 'F', 'P'])).toBe('');
  });
});
