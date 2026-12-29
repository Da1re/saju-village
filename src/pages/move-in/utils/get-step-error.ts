import type { AnswerError, RideStep } from '../constants';
import type { CalendarDate, MoveInFormValues } from '../models';
import { checkBirthYear } from './check-birth-year';
import { checkBirthday } from './check-birthday';

type StepCheck = (values: MoveInFormValues, today: CalendarDate) => AnswerError | null;

function checkYearStep(values: MoveInFormValues, today: CalendarDate) {
  return checkBirthYear(values.year, today);
}

/** 해 단계에서는 아직 안 쓴 월·일을 보지 않아야 해서 단계마다 확인할 것을 따로 둔다 */
const STEP_CHECKS: Partial<Record<RideStep, StepCheck>> = {
  year: checkYearStep,
  birthday: checkBirthday,
};

export function getStepError(
  step: RideStep,
  values: MoveInFormValues,
  today: CalendarDate,
): AnswerError | null {
  const check = STEP_CHECKS[step];
  if (!check) return null;

  return check(values, today);
}
