import { describe, expect, it } from 'vitest';
import { isAnswerError } from './is-answer-error';

describe('isAnswerError', () => {
  it.each(['future', 'type-partial'])('"%s" 는 참', (value) => {
    expect(isAnswerError(value)).toBe(true);
  });

  it.each(['required', undefined, 3])('%s 는 거짓', (value) => {
    expect(isAnswerError(value)).toBe(false);
  });
});
