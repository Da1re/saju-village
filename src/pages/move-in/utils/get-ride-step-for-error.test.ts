import { describe, expect, it } from 'vitest';
import type { Letters } from '../models';
import { getRideStepForError } from './get-ride-step-for-error';

const BLANK: Letters = ['', '', '', ''];

describe('getRideStepForError', () => {
  it.each(['before-1900', 'year-future'] as const)('%s 는 해 단계', (error) => {
    expect(getRideStepForError(error, BLANK)).toBe('year');
  });

  it.each(['date-empty', 'not-exist', 'future'] as const)('%s 는 생일 단계', (error) => {
    expect(getRideStepForError(error, BLANK)).toBe('birthday');
  });

  it('type-partial 은 비어 있는 첫 질문', () => {
    expect(getRideStepForError('type-partial', ['E', '', 'T', ''])).toBe('q1');
    expect(getRideStepForError('type-partial', ['', 'N', '', ''])).toBe('q0');
  });
});
