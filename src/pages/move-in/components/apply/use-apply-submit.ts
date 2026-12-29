import { useFormContext } from 'react-hook-form';
import type { FormEvent } from 'react';
import { ANSWER_ERROR_LABEL } from '../../constants';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import { checkAnswers, getIlgan, getToday, toCalendarDate } from '../../utils';

/**
 * 택시와 같은 이유로 handleSubmit 을 쓰지 않는다. 비동기이고 제출할 때 root 오류를 지워 버린다.
 * 오늘 날짜는 렌더가 아니라 누른 순간에 읽어야 자정을 넘겨도 맞다
 */
export function useApplySubmit() {
  const { getValues, setError } = useFormContext<MoveInFormValues>();
  const getOff = useMoveInStore((state) => state.getOff);

  const submitApply = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = getValues();
    const today = getToday();
    const error = checkAnswers(values, today);
    if (error) {
      setError('root.apply', { type: error, message: ANSWER_ERROR_LABEL[error] });
      return;
    }

    const result = getIlgan(toCalendarDate(values), today);
    if (result.ok) getOff(result.stem);
  };

  return submitApply;
}
