import { describe, expect, it } from 'vitest';
import {
  ARRIVE_LINE,
  BIRTHDAY_LINE,
  GREET_LINE,
  QUESTIONS,
  YEAR_LINE,
  ZODIAC_LINES,
} from '../constants';
import type { Letters, MoveInFormValues } from '../models';
import { getRideLine } from './get-ride-line';

function valuesWith(letters: Letters): MoveInFormValues {
  return { year: '1998', month: '3', day: '14', letters };
}

function reactionOf(question: number, letter: string) {
  return QUESTIONS[question].choices.find((choice) => choice.letter === letter)?.reaction;
}

describe('getRideLine', () => {
  const blank = valuesWith(['', '', '', '']);

  it('앞 세 단계는 정해진 대사', () => {
    expect(getRideLine('greet', blank)).toBe(GREET_LINE);
    expect(getRideLine('year', blank)).toBe(YEAR_LINE);
    expect(getRideLine('birthday', blank)).toBe(BIRTHDAY_LINE);
  });

  it('첫 질문 앞에는 띠 한마디', () => {
    expect(getRideLine('q0', blank)).toBe(`${ZODIAC_LINES[2]}\n${QUESTIONS[0].ask}`);
  });

  it('다음 질문 앞에는 앞 질문 반응', () => {
    const values = valuesWith(['E', '', '', '']);
    expect(getRideLine('q1', values)).toBe(`${reactionOf(0, 'E')}\n${QUESTIONS[1].ask}`);
  });

  it('셋째·넷째 질문도 바로 앞 질문 반응을 쓴다', () => {
    const second = valuesWith(['E', 'N', '', '']);
    expect(getRideLine('q2', second)).toBe(`${reactionOf(1, 'N')}\n${QUESTIONS[2].ask}`);

    const third = valuesWith(['E', 'N', 'F', '']);
    expect(getRideLine('q3', third)).toBe(`${reactionOf(2, 'F')}\n${QUESTIONS[3].ask}`);
  });

  it('내리기 앞에는 마지막 질문 반응', () => {
    const values = valuesWith(['E', 'N', 'F', 'P']);
    expect(getRideLine('get-off', values)).toBe(`${reactionOf(3, 'P')}\n${ARRIVE_LINE}`);
  });

  it('반응이 비면 앞 빈 줄 없이 질문만', () => {
    expect(getRideLine('q1', blank)).toBe(QUESTIONS[1].ask);
  });
});
