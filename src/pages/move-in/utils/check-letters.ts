import { AnswerError } from '../constants';
import type { Letters } from '../models';

/** 비워 두는 것은 허용하지만 일부만 고르면 세 글자짜리 유형이 되어 마을을 정할 수 없다 */
export function checkLetters(letters: Letters): AnswerError | null {
  const picked = letters.filter(Boolean).length;
  if (picked === 0 || picked === letters.length) return null;

  return AnswerError.TYPE_PARTIAL;
}
