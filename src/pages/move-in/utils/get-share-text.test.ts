import { describe, expect, it } from 'vitest';
import { CATS, STEM_IDS } from '../constants';
import { getShareText } from './get-share-text';

describe('getShareText', () => {
  it('수식어·이름·마을로 문장을 만든다', () => {
    expect(getShareText('gap', 'ENFP')).toBe('벌써 신이 난 나무 고양이로 풍선 마을에 이사 왔어요');
  });

  it('유형이 없으면 수식어 없이 사주 마을', () => {
    expect(getShareText('gap', null)).toBe('나무 고양이로 사주 마을에 이사 왔어요');
  });

  it('조사 "로"가 맞으려면 이름이 모두 "고양이"로 끝나야 한다', () => {
    for (const id of STEM_IDS) expect(CATS[id].name.endsWith('고양이')).toBe(true);
  });
});
