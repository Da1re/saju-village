import { STEM_IDS } from '../constants';
import type { BirthDateError, CalendarDate, IlganResult } from '../models';
import { isExistingDate, toJulianDayNumber } from './calendar';

function validateBirthDate(birth: CalendarDate, today: CalendarDate): BirthDateError | null {
  if (!isExistingDate(birth)) return 'not-exist';
  if (birth.year < 1900) return 'before-1900';
  if (toJulianDayNumber(birth) > toJulianDayNumber(today)) return 'future';

  return null;
}

/**
 * 생일의 일간(그날 일진의 천간). 첫 버전은 자정 기준이라 밤 11시~자정 출생도 그날로 본다.
 * 오늘 날짜를 안에서 읽지 않고 받아야 테스트할 때 결과가 날짜에 따라 바뀌지 않는다
 */
export function getIlgan(birth: CalendarDate, today: CalendarDate): IlganResult {
  const error = validateBirthDate(birth, today);
  if (error) return { ok: false, error };

  const stemIndex = (toJulianDayNumber(birth) + 9) % 10;
  return { ok: true, stem: STEM_IDS[stemIndex] };
}
