import { describe, expect, it } from 'vitest';
import type { Letters } from '../models';
import { checkLetters } from './check-letters';

describe('checkLetters', () => {
  it.each<{ label: string; letters: Letters }>([
    { label: '0글자', letters: ['', '', '', ''] },
    { label: '4글자', letters: ['E', 'N', 'F', 'P'] },
  ])('$label 는 통과', ({ letters }) => {
    expect(checkLetters(letters)).toBeNull();
  });

  it.each<{ label: string; letters: Letters }>([
    { label: '1글자', letters: ['E', '', '', ''] },
    { label: '2글자', letters: ['E', 'N', '', ''] },
    { label: '3글자', letters: ['E', 'N', 'F', ''] },
  ])('$label 는 type-partial', ({ letters }) => {
    expect(checkLetters(letters)).toBe('type-partial');
  });
});
