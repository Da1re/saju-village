import { RIDE_STEPS } from '../constants';
import type { AnswerError, RideStep } from '../constants';
import type { Letters } from '../models';
import { getErrorField } from './get-error-field';

/**
 * 성격유형 오류는 비어 있는 첫 질문으로 되돌린다.
 * 해·날짜 오류는 오류 칸 이름(year·birthday)을 단계 이름과 같게 지어 그대로 돌려준다. 이름이 어긋나면 타입체크가 잡는다.
 * `q${n}` 템플릿은 RideStep 으로 좁혀지지 않아 RIDE_STEPS 에서 위치로 꺼낸다
 */
export function getRideStepForError(error: AnswerError, letters: Letters): RideStep {
  const field = getErrorField(error);
  if (field !== 'letters') return field;

  const blank = Math.max(
    letters.findIndex((letter) => !letter),
    0,
  );

  return RIDE_STEPS[RIDE_STEPS.indexOf('q0') + blank];
}
