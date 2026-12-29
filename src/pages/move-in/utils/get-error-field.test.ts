import { describe, expect, it } from 'vitest';
import { getErrorField } from './get-error-field';

describe('getErrorField', () => {
  it.each(['before-1900', 'year-future'] as const)('%s 는 해 칸', (error) => {
    expect(getErrorField(error)).toBe('year');
  });

  it.each(['date-empty', 'not-exist', 'future'] as const)('%s 는 월·일 칸', (error) => {
    expect(getErrorField(error)).toBe('birthday');
  });

  it('type-partial 은 성격유형', () => {
    expect(getErrorField('type-partial')).toBe('letters');
  });
});
