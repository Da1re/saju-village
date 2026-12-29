import { describe, expect, it } from 'vitest';
import { getBondLine } from './get-bond-line';

// gi 순번 5 → CAT_BONDS[0], INFJ → NF
describe('getBondLine', () => {
  it('고양이 궁합 + 유형 궁합', () => {
    expect(getBondLine('gi', 'INFJ')).toBe(
      '나무는 밭에 뿌리를 내려요. 같이 있으면 둘 다 든든해져요. 둘 다 마음부터 읽어요. 한쪽이 나서면 한쪽이 기다려 줘요.',
    );
  });

  it('유형이 없으면 고양이 궁합만', () => {
    expect(getBondLine('gi', null)).toBe(
      '나무는 밭에 뿌리를 내려요. 같이 있으면 둘 다 든든해져요.',
    );
  });
});
