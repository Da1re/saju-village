import { STEM_IDS } from '../constants';
import type { StemId } from '../constants';

/** 공유 링크처럼 밖에서 들어온 문자열은 주민 id 표에 있을 때만 주민으로 본다 */
export function isStemId(value: string): value is StemId {
  return STEM_IDS.some((id) => id === value);
}
