import type { StemId } from '../../constants';
import { useResident } from '../../hooks';
import { useMapStore } from '../../store';
import { getHomeCat } from '../../utils';

/** 고양이 줄과 대사가 같은 고양이를 봐야 해서 위에서 내려받지 않고 각자 이 훅으로 읽는다 */
export function useMapWho(): StemId {
  const resident = useResident();
  const spot = useMapStore((state) => state.spot);
  const who = useMapStore((state) => state.who);

  return who ?? getHomeCat(spot, resident);
}
