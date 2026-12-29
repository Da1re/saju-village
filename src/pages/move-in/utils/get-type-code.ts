import { TYPE_CODES } from '../constants';
import type { TypeCode } from '../constants';
import type { Letters } from '../models';
import { toTypeCode } from './to-type-code';

export function isTypeCode(code: string): code is TypeCode {
  return TYPE_CODES.some((type) => type === code);
}

/** 표에 없는 문자열로 수식어·마을을 찾으면 undefined 가 나와서 16개 유형 안에 들 때만 유형으로 본다 */
export function getTypeCode(letters: Letters): TypeCode | null {
  const code = toTypeCode(letters);

  return isTypeCode(code) ? code : null;
}
