import { describe, expect, it } from 'vitest';
import type { MoveInFormValues } from '../models';
import { checkBirthday } from './check-birthday';
import { getStepError } from './get-step-error';

const TODAY = { year: 2026, month: 12, day: 29 };
const EMPTY: MoveInFormValues = { year: '', month: '', day: '', letters: ['', '', '', ''] };

describe('getStepError', () => {
  it.each(['greet', 'q0', 'get-off'] as const)('%s 는 값이 비어도 오류를 내지 않는다', (step) => {
    expect(getStepError(step, EMPTY, TODAY)).toBeNull();
  });

  it('해 단계는 해만 본다', () => {
    expect(getStepError('year', { ...EMPTY, year: '1998' }, TODAY)).toBeNull();
    expect(getStepError('year', { ...EMPTY, year: '1899', month: '3', day: '14' }, TODAY)).toBe(
      'before-1900',
    );
  });

  it.each([
    { year: '1998', month: '', day: '14' },
    { year: '2023', month: '02', day: '29' },
    { year: '2026', month: '12', day: '30' },
    { year: '1998', month: '03', day: '14' },
  ])('생일 단계는 checkBirthday 와 같다 ($year-$month-$day)', (date) => {
    const values = { ...EMPTY, ...date };
    expect(getStepError('birthday', values, TODAY)).toBe(checkBirthday(values, TODAY));
  });
});
