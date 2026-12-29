import { describe, expect, it } from 'vitest';
import { checkAnswers } from './check-answers';

const TODAY = { year: 2026, month: 12, day: 29 };

describe('checkAnswers', () => {
  it('해 오류를 날짜·유형보다 먼저 본다', () => {
    expect(
      checkAnswers({ year: '1899', month: '13', day: '1', letters: ['E', '', '', ''] }, TODAY),
    ).toBe('before-1900');
  });

  it('날짜 오류를 유형보다 먼저 본다', () => {
    expect(
      checkAnswers({ year: '2000', month: '2', day: '30', letters: ['E', '', '', ''] }, TODAY),
    ).toBe('not-exist');
  });

  it('날짜가 맞고 유형이 비면 통과', () => {
    expect(
      checkAnswers({ year: '2000', month: '1', day: '1', letters: ['', '', '', ''] }, TODAY),
    ).toBeNull();
  });

  it('날짜가 맞고 유형이 세 글자면 type-partial', () => {
    expect(
      checkAnswers({ year: '2000', month: '1', day: '1', letters: ['E', 'N', 'F', ''] }, TODAY),
    ).toBe('type-partial');
  });
});
