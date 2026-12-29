import { AnswerError } from '../constants';

/** react-hook-form 의 오류 type 은 string | number 라서 우리 오류 코드인지 좁혀야 맵에서 꺼낼 수 있다 */
export function isAnswerError(value: unknown): value is AnswerError {
  return Object.values(AnswerError).some((code) => code === value);
}
