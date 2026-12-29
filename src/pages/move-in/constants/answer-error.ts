export const AnswerError = {
  BEFORE_1900: 'before-1900',
  YEAR_FUTURE: 'year-future',
  DATE_EMPTY: 'date-empty',
  NOT_EXIST: 'not-exist',
  FUTURE: 'future',
  TYPE_PARTIAL: 'type-partial',
} as const;

export type AnswerError = (typeof AnswerError)[keyof typeof AnswerError];

export const ANSWER_ERROR_LABEL: Record<AnswerError, string> = {
  'before-1900': '태어난 해를 네 자리로 써 주세요. 1900년부터 돼요.',
  'year-future': '아직 안 온 해예요. 다시 확인해 주세요.',
  'date-empty': '태어난 월과 일을 써 주세요.',
  'not-exist': '달력에 없는 날짜예요. 월과 일을 확인해 주세요.',
  future: '아직 안 온 날이에요. 다시 확인해 주세요.',
  'type-partial': '성격유형은 네 글자를 다 고르거나 비워 주세요.',
};
