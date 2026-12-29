import type { StemId } from '../constants';

/** 그림 경로를 만드는 곳은 여기 하나다. 그림 폴더 구조가 바뀌면 여기만 고친다 */
export function getPoseSrc(stem: StemId, pose: string): string {
  return `/img/${stem}/${pose}.webp`;
}
