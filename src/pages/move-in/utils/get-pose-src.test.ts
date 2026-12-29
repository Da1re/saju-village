import { describe, expect, it } from 'vitest';
import { getLineupSrc, getPoseSrc, getSceneSrc } from './get-pose-src';

describe('getPoseSrc', () => {
  it('주민 id 와 포즈 이름으로 경로를 만든다', () => {
    expect(getPoseSrc('gap', 'acorn')).toBe('/img/gap/acorn.webp');
  });
});

describe('getLineupSrc', () => {
  it('주민 id 로 기본 자세 경로를 만든다', () => {
    expect(getLineupSrc('gap')).toBe('/img/lineup/gap.webp');
  });
});

describe('getSceneSrc', () => {
  it('장면 이름으로 경로를 만든다', () => {
    expect(getSceneSrc('map')).toBe('/img/scene/map.webp');
  });
});
