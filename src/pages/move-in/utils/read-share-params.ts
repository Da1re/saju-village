import type { Resident } from '../models';
import { isTypeCode } from './get-type-code';
import { isStemId } from './is-stem-id';

/** 메신저를 거치며 대소문자·공백이 바뀐 링크도 열리게 고쳐 읽는다. 주민 id 를 못 읽으면 친구 주민증 대신 평소처럼 시작한다 */
export function readShareParams(search: string): Resident | null {
  const params = new URLSearchParams(search);
  const stem = (params.get('cat') ?? '').trim().toLowerCase();
  if (!isStemId(stem)) return null;

  const type = (params.get('type') ?? '').trim().toUpperCase();

  return { stem, type: isTypeCode(type) ? type : null };
}
