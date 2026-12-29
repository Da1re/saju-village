import type { Letters } from '../models';

/** 한 글자라도 비면 성격유형이 없는 것으로 본다. 세 글자짜리 유형을 만들지 않기 위해서다 */
export function toTypeCode(letters: Letters) {
  if (letters.some((letter) => !letter)) return '';

  return letters.join('');
}
