import type { StemId, TypeCode } from '../constants';
import type { Resident } from '../models';
import { getMateStem } from './get-mate-stem';
import { getMateType } from './get-mate-type';

export type SpotLodger = { role: 'mine' | 'mate'; stem: StemId };

/** 지도에는 내 고양이와 단짝만 자기 마을에 서 있다. 유형이 없으면 사는 마을도 없어 아무 데도 서지 않는다 */
export function getSpotLodger(spot: TypeCode, mine: Resident): SpotLodger | null {
  if (!mine.type) return null;
  if (spot === mine.type) return { role: 'mine', stem: mine.stem };
  if (spot === getMateType(mine.type)) return { role: 'mate', stem: getMateStem(mine.stem) };

  return null;
}

/** 아무도 서 있지 않은 마을은 시안처럼 첫 고양이(gap)를 먼저 보여 준다 */
export function getHomeCat(spot: TypeCode, mine: Resident): StemId {
  return getSpotLodger(spot, mine)?.stem ?? 'gap';
}
