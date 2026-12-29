import type { StemId, TypeCode } from '../constants';
import type { CalendarDate } from './calendar-date';

/** 도착·주민증 화면이 읽는 내 결과. 폼 값과 스토어에서 그때그때 만든다 */
export interface Resident {
  stem: StemId;
  type: TypeCode | null;
  birth: CalendarDate;
}
