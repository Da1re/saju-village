import { describe, expect, it } from 'vitest';
import { TYPE_CODES } from '../constants';
import { getMateType } from './get-mate-type';

describe('getMateType', () => {
  it('짝의 짝은 자기', () => {
    TYPE_CODES.forEach((type) => expect(getMateType(getMateType(type))).toBe(type));
  });

  it('첫 글자와 끝 글자만 반대', () => {
    expect(getMateType('ENFP')).toBe('INFJ');
  });

  it('유형이 없으면 null', () => {
    expect(getMateType(null)).toBeNull();
  });
});
