import { CATS } from '../constants';
import type { StemId, TypeCode } from '../constants';
import { getTypeProfile } from './get-type-profile';

/** 유형이 없으면 수식어가 빈 문자열이라 빼고 이어 붙여야 앞에 공백이 남지 않는다 */
export function getShareText(stem: StemId, type: TypeCode | null): string {
  const { adjective, village } = getTypeProfile(type);
  const name = [adjective, CATS[stem].name].filter(Boolean).join(' ');

  return `${name}로 ${village}에 이사 왔어요`;
}
