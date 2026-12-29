import { AnswerError } from '../constants';
import type { CalendarDate } from '../models';

/** 빈 값과 두 자리 해("02")도 1900 미만으로 걸러 네 자리로 다시 쓰게 한다 */
export function checkBirthYear(year: string, today: CalendarDate): AnswerError | null {
  const value = Number(year);
  if (value < 1900) return AnswerError.BEFORE_1900;
  if (value > today.year) return AnswerError.YEAR_FUTURE;

  return null;
}
