import { describe, expect, it } from 'vitest';
import { toggleLetter } from './toggle-letter';

describe('toggleLetter', () => {
  it('빈 자리는 고른 글자', () => {
    expect(toggleLetter('', 'E')).toBe('E');
  });

  it('다른 글자가 있으면 고른 글자로 바꾼다', () => {
    expect(toggleLetter('I', 'E')).toBe('E');
  });

  it('같은 글자를 다시 누르면 비운다', () => {
    expect(toggleLetter('E', 'E')).toBe('');
  });
});
