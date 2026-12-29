import { STEM_IDS } from '../constants';
import type { StemId } from '../constants';

/** 천간합(갑기·을경·병신·정임·무계)은 순서로 다섯 칸 떨어진 짝이라 서로가 서로의 짝이 된다 */
export function getMateStem(stem: StemId): StemId {
  return STEM_IDS[(STEM_IDS.indexOf(stem) + 5) % STEM_IDS.length];
}
