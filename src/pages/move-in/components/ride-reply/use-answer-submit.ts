import { useFormContext } from 'react-hook-form';
import type { FormEvent } from 'react';
import { ANSWER_ERROR_LABEL, RIDE_STEPS } from '../../constants';
import type { AnswerError } from '../../constants';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import { getIlgan, getStepError, getToday, toCalendarDate } from '../../utils';

/**
 * 오류를 보여 줄 곳이 대화창 한 줄뿐이라 필드 rules 대신 단계별 순수 함수로 바로 확인한다.
 * handleSubmit 은 비동기이고 제출할 때 root 오류를 지워 버려서 쓰지 않는다.
 * 오늘 날짜는 렌더가 아니라 누른 순간에 읽어야 자정을 넘겨도 맞다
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
    const result = getIlgan(toCalendarDate(getValues()), getToday());
    if (result.ok) {
      getOff(result.stem);
      return;
    }

    goTo('birthday');
    showError(result.error);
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
