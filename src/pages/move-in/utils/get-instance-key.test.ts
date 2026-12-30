import { describe, expect, it } from 'vitest';
import { getInstanceKey } from './get-instance-key';

describe('getInstanceKey', () => {
  it('같은 객체는 몇 번을 물어도 같은 key', () => {
    const error = { type: 'date-empty', message: '태어난 월과 일을 써 주세요.' };

    expect(getInstanceKey(error)).toBe(getInstanceKey(error));
  });

  it('내용이 같아도 새 객체면 다른 key', () => {
    const first = { type: 'date-empty', message: '태어난 월과 일을 써 주세요.' };
    const second = { ...first };

    expect(getInstanceKey(second)).not.toBe(getInstanceKey(first));
  });
});
