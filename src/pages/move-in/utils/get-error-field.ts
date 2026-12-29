import type { AnswerError } from '../constants';

type ErrorField = 'year' | 'birthday' | 'letters';

/** 오류 코드가 늘면 여기서 타입 오류가 나도록 Partial 없이 Record 로 둔다 */
const ERROR_FIELDS: Record<AnswerError, ErrorField> = {
  'before-1900': 'year',
  'year-future': 'year',
  'date-empty': 'birthday',
  'not-exist': 'birthday',
  future: 'birthday',
  'type-partial': 'letters',
};

export function getErrorField(error: AnswerError): ErrorField {
  return ERROR_FIELDS[error];
}
