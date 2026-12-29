import type { CalendarDate } from '../models';
import { toJulianDayNumber } from './calendar';

/** 생일의 일진(천간 + 지지). 일간 계산(getIlgan)과 같은 율리우스일 번호를 써야 하루 어긋나지 않는다 */
export function getDayPillar(birth: CalendarDate): string {
  const dayNumber = toJulianDayNumber(birth);

  return '갑을병정무기경신임계'[(dayNumber + 9) % 10] + '자축인묘진사오미신유술해'[(dayNumber + 1) % 12];
}
