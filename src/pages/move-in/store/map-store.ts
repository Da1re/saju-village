import { FALLBACK_SPOT } from '../constants';
import type { StemId, TypeCode } from '../constants';
import { createStore } from './create-store';

const initialState = {
  spot: FALLBACK_SPOT,
  /** 고양이 줄에서 직접 고른 고양이. null 이면 고른 마을에 사는 고양이를 보여 준다 */
  who: null as StemId | null,
};

type MapFields = typeof initialState;

// 범용 세터는 두지 않는다. 마을을 바꿀 때 고른 고양이를 비우는 규칙을 건너뛰는 통로가 된다
type MapState = MapFields & {
  pickSpot: (spot: TypeCode) => void;
  pickWho: (who: StemId) => void;
};

/** 지도에 들어갈 때마다 내 마을에서 새로 시작해야 해서 move-in 스토어가 아니라 지도 서브트리에 따로 둔다 */
export const { Provider: MapStoreProvider, useStore: useMapStore } = createStore<MapState>(
  (init) => (set) => ({
    ...initialState,
    ...init,
    pickSpot: (spot) => set({ spot, who: null }),
    pickWho: (who) => set({ who }),
  }),
);
