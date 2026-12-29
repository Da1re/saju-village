import { describe, expect, it } from 'vitest';
import { getTypeProfile } from './get-type-profile';

describe('getTypeProfile', () => {
  it('유형의 수식어·마을·자리', () => {
    expect(getTypeProfile('ENFP')).toEqual({
      adjective: '벌써 신이 난',
      village: '풍선 마을',
      spot: [0.465, 0.385],
    });
  });

  it('유형이 없으면 시안 대체값', () => {
    expect(getTypeProfile(null)).toEqual({ adjective: '', village: '사주 마을', spot: [0.5, 0.5] });
  });
});
