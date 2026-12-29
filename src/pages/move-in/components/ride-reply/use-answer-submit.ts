import { useFormContext } from 'react-hook-form';
import type { FormEvent } from 'react';
import { ANSWER_ERROR_LABEL, AnswerError, RIDE_STEPS } from '../../constants';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import {
  checkAnswers,
  getIlgan,
  getRideStepForError,
  getStepError,
  getToday,
  toCalendarDate,
} from '../../utils';

/**
 * 오류를 보여 줄 곳이 대화창 한 줄뿐이라 필드 rules 대신 단계별 순수 함수로 바로 확인한다.
 * handleSubmit 은 비동기이고 제출할 때 root 오류를 지워 버려서 쓰지 않는다.
 * 오늘 날짜는 렌더가 아니라 누른 순간에 읽어야 자정을 넘겨도 맞다.
 * 내릴 때는 신청서에서 고친 값까지 전부 다시 본다. 신청서에서 해나 성격유형을 바꾸고 돌아올 수 있다
 */
export function useAnswerSubmit() {
  const { getValues, setError, clearErrors } = useFormContext<MoveInFormValues>();
  const stepIndex = useMoveInStore((state) => state.stepIndex);
  const goNext = useMoveInStore((state) => state.goNext);
  const goTo = useMoveInStore((state) => state.goTo);
  const getOff = useMoveInStore((state) => state.getOff);

  const showError = (code: AnswerError) => {
    setError('root.ride', { type: code, message: ANSWER_ERROR_LABEL[code] });
  };

  const leaveCab = () => {
    const values = getValues();
    const today = getToday();
    const error = checkAnswers(values, today);
    // 질문은 답을 골라도 오류를 지우지 않고 택시에는 비워 둘 방법도 없어서, 문구 없이 기사님 질문으로만 되돌린다
    if (error === AnswerError.TYPE_PARTIAL) {
      goTo(getRideStepForError(error, values.letters));
      return;
    }

    if (error) {
      goTo(getRideStepForError(error, values.letters));
      showError(error);
      return;
    }

    const result = getIlgan(toCalendarDate(values), today);
    if (result.ok) getOff(result.stem);
  };

  const submitAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const step = RIDE_STEPS[stepIndex];
    if (step === 'get-off') {
      leaveCab();
      return;
    }

    const error = getStepError(step, getValues(), getToday());
    if (error) {
      showError(error);
      return;
    }

    clearErrors('root.ride');
    goNext();
  };

  return submitAnswer;
}
