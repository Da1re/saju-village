import { describe, expect, it } from 'vitest';
import { getPoseSrc } from './get-pose-src';

describe('getPoseSrc', () => {
  it('주민 id 와 포즈 이름으로 경로를 만든다', () => {
    expect(getPoseSrc('gap', 'acorn')).toBe('/img/gap/acorn.webp');
  });
});
