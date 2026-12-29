import { useMoveInStore } from '../store';

/** 친구 주민증인지 묻는 곳이 많아 스토어 모양(friend 가 null 이 아님)을 여기 한 곳에만 둔다 */
export function useIsFriend(): boolean {
  return useMoveInStore((state) => state.friend !== null);
}
