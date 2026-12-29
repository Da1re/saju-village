import { describe, expect, it } from 'vitest';
import { getHomeCat, getSpotLodger } from './get-spot-lodger';

// 갑의 단짝은 기, ENFP 의 단짝 유형은 INFJ
const MINE = { stem: 'gap', type: 'ENFP' } as const;

describe('getSpotLodger', () => {
  it('내 유형 마을에는 내 고양이', () => {
    expect(getSpotLodger('ENFP', MINE)).toEqual({ role: 'mine', stem: 'gap' });
  });

  it('단짝 유형 마을에는 단짝 고양이', () => {
    expect(getSpotLodger('INFJ', MINE)).toEqual({ role: 'mate', stem: 'gi' });
  });

  it('그 밖의 마을에는 아무도 없다', () => {
    expect(getSpotLodger('ISTJ', MINE)).toBeNull();
  });

  it('내 유형이 없으면 어느 마을에도 없다', () => {
    expect(getSpotLodger('ENFP', { stem: 'gap', type: null })).toBeNull();
    expect(getSpotLodger('INFP', { stem: 'gap', type: null })).toBeNull();
  });
});

describe('getHomeCat', () => {
  it('내 마을은 내 고양이, 단짝 마을은 단짝 고양이', () => {
    expect(getHomeCat('ENFP', MINE)).toBe('gap');
    expect(getHomeCat('INFJ', MINE)).toBe('gi');
  });

  it('그 밖의 마을은 gap', () => {
    expect(getHomeCat('ISTJ', { stem: 'im', type: 'ENFP' })).toBe('gap');
  });

  it('내 유형이 없으면 gap', () => {
    expect(getHomeCat('INFP', { stem: 'im', type: null })).toBe('gap');
  });
});
