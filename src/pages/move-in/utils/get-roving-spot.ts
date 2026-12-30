import { TYPE_CODES } from '../constants';
import type { TypeCode } from '../constants';

/** 지도 이름표가 지역 순서로 놓여 있어 오른쪽·아래는 다음 마을, 왼쪽·위는 이전 마을로 본다. 끝에서는 반대쪽 끝으로 돈다 */
const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

/** 지도 이름표에서 누른 키로 다음에 초점을 줄 마을을 고른다. 다루지 않는 키면 null */
export function getRovingSpot(current: TypeCode, key: string): TypeCode | null {
  if (key === 'Home') return TYPE_CODES[0];
  if (key === 'End') return TYPE_CODES[TYPE_CODES.length - 1];

  const step = KEY_STEPS[key];
  if (!step) return null;

  const index = TYPE_CODES.indexOf(current);
  return TYPE_CODES[(index + step + TYPE_CODES.length) % TYPE_CODES.length];
}
