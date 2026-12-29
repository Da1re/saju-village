import { describe, expect, it } from 'vitest';
import { STEM_IDS } from '../constants';
import { isStemId } from './is-stem-id';

describe('isStemId', () => {
  it('천간 id 10개는 참', () => {
    for (const id of STEM_IDS) expect(isStemId(id)).toBe(true);
  });

  it('대문자·빈 값·없는 id는 거짓', () => {
    expect(isStemId('GAP')).toBe(false);
    expect(isStemId('')).toBe(false);
    expect(isStemId('foo')).toBe(false);
  });
});
