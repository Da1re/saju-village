import { CATS } from '../constants';
import type { StemId } from '../constants';
import type { MoveInView } from '../store';

/** 체크무늬는 주민증에서만 내 고양이 색이고, 다시 하기로 택시에 돌아가면 기본 분홍으로 돌아온다 */
export function getCheckColor(view: MoveInView, stem: StemId | null): string {
  if (view !== 'card' || !stem) return 'var(--color-check)';

  return CATS[stem].check;
}
