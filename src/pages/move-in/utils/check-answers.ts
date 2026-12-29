import type { AnswerError } from '../constants';
import type { CalendarDate, MoveInFormValues } from '../models';
import { checkBirthYear } from './check-birth-year';
import { checkBirthday } from './check-birthday';
import { checkLetters } from './check-letters';

/** 신청서 제출과 택시에서 내릴 때가 같은 순서로 본다. 해를 먼저 봐야 두 자리 해가 "달력에 없는 날짜"로 뜨지 않는다 */
export function checkAnswers(values: MoveInFormValues, today: CalendarDate): AnswerError | null {
  return (
    checkBirthYear(values.year, today) ??
    checkBirthday(values, today) ??
    checkLetters(values.letters)
  );
}
