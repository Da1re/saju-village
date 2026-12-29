import { TYPE_PROFILES } from '../constants';
import type { TypeCode } from '../constants';
import type { TypeProfile } from '../models';

/** 성격유형을 비워 둘 수 있는 신청서(할 일 6)를 위해 시안의 대체값(이름 없는 사주 마을, 지도 가운데)을 둔다 */
export function getTypeProfile(type: TypeCode | null): TypeProfile {
  if (!type) return { adjective: '', village: '사주 마을', spot: [0.5, 0.5] };

  return TYPE_PROFILES[type];
}
