import { ARRIVE_LINE, BIRTHDAY_LINE, GREET_LINE, QUESTIONS, YEAR_LINE } from '../constants';
import type { RideStep } from '../constants';
import type { LetterIndex, MoveInFormValues } from '../models';
import { getZodiacLine } from './get-zodiac-line';
import { toCalendarDate } from './to-calendar-date';

type LineBuilder = (values: MoveInFormValues) => string;

/** 반응이 비어 있으면(이전으로 돌아와 아직 안 고른 경우) 빈 줄 없이 질문만 남긴다 */
function joinLine(lead: string, ask: string) {
  return [lead, ask].filter(Boolean).join('\n');
}

function getReaction(values: MoveInFormValues, index: LetterIndex) {
  const picked = QUESTIONS[index].choices.find((choice) => choice.letter === values.letters[index]);
  return picked?.reaction ?? '';
}

function greetLine() {
  return GREET_LINE;
}

function yearLine() {
  return YEAR_LINE;
}

function birthdayLine() {
  return BIRTHDAY_LINE;
}

function firstQuestionLine(values: MoveInFormValues) {
  return joinLine(getZodiacLine(toCalendarDate(values)), QUESTIONS[0].ask);
}

function secondQuestionLine(values: MoveInFormValues) {
  return joinLine(getReaction(values, 0), QUESTIONS[1].ask);
}

function thirdQuestionLine(values: MoveInFormValues) {
  return joinLine(getReaction(values, 1), QUESTIONS[2].ask);
}

function fourthQuestionLine(values: MoveInFormValues) {
  return joinLine(getReaction(values, 2), QUESTIONS[3].ask);
}

function getOffLine(values: MoveInFormValues) {
  return joinLine(getReaction(values, 3), ARRIVE_LINE);
}

const LINE_BY_STEP: Record<RideStep, LineBuilder> = {
  greet: greetLine,
  year: yearLine,
  birthday: birthdayLine,
  q0: firstQuestionLine,
  q1: secondQuestionLine,
  q2: thirdQuestionLine,
  q3: fourthQuestionLine,
  'get-off': getOffLine,
};

export function getRideLine(step: RideStep, values: MoveInFormValues) {
  return LINE_BY_STEP[step](values);
}
