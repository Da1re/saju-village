import { AnswerError } from '../constants';
import type { CalendarDate, MoveInFormValues } from '../models';
import { getIlgan } from './get-ilgan';
import { toCalendarDate } from './to-calendar-date';

/** "0"·"00" 도 빈 값으로 본다. 그대로 넘기면 "달력에 없는 날짜"가 떠서 무엇을 안 썼는지 알기 어렵다 */
export function checkBirthday(
  values: Pick<MoveInFormValues, 'year' | 'month' | 'day'>,
  today: CalendarDate,
): AnswerError | null {
  if (Number(values.month) === 0 || Number(values.day) === 0) return AnswerError.DATE_EMPTY;

  const result = getIlgan(toCalendarDate(values), today);
  if (result.ok) return null;

  return result.error;
}
