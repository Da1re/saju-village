import type { StemId, TypeCode } from '../constants';

/** 도착·주민증·지도가 읽는 결과. 친구 주민증이면 링크에서 온 값이다 */
export interface Resident {
  stem: StemId;
  type: TypeCode | null;
}
