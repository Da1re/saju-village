import type { TypeCode } from '../constants';
import { getTypeCode } from './get-type-code';

/** 첫 글자와 끝 글자만 반대로 해야 짝의 짝이 다시 자기가 된다 */
export function getMateType(type: TypeCode | null): TypeCode | null {
  if (!type) return null;

  const [first, second, third, last] = type;
  const flippedFirst = first === 'E' ? 'I' : 'E';
  const flippedLast = last === 'J' ? 'P' : 'J';

  return getTypeCode([flippedFirst, second, third, flippedLast]);
}
