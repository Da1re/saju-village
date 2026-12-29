import { describe, expect, it } from 'vitest';
import { STEM_IDS } from '../constants';
import { getMateStem } from './get-mate-stem';

describe('getMateStem', () => {
  it('짝의 짝은 자기이고 자기 자신은 짝이 아니다', () => {
    STEM_IDS.forEach((stem) => {
      expect(getMateStem(getMateStem(stem))).toBe(stem);
      expect(getMateStem(stem)).not.toBe(stem);
    });
  });

  it('갑의 짝은 기', () => {
    expect(getMateStem('gap')).toBe('gi');
  });
});
