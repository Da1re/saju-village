import { RIDE_STEPS } from '../constants';
import type { RideStep, StemId, TypeCode } from '../constants';
import { createStore } from './create-store';

export type MoveInView = 'ride' | 'apply' | 'arrive' | 'card' | 'map';

export type MoveInMode = 'ride' | 'apply';

const initialState = {
  view: 'ride' as MoveInView,
  /** 마지막으로 고른 길(택시/신청서). 다시 하기가 이 길로 돌아간다 */
  mode: 'ride' as MoveInMode,
  stepIndex: 0,
  /** 처음 들어온 greet 에서만 초점을 주지 않으려고 한 번이라도 단계를 옮겼는지 기억한다 */
  moved: false,
  stem: null as StemId | null,
  /** 주민증에서 넘겨 본 포즈 이름. null 이면 성격유형에 맞는 첫 포즈를 보여 준다 */
  pose: null as string | null,
  /** null 이 아니면 링크로 받은 친구 주민증이다. 친구 유형은 폼 글자가 아니라 링크에서 와서 따로 둔다 */
  friend: null as { type: TypeCode | null } | null,
};

type MoveInFields = typeof initialState;

// 범용 세터(onChangeProperty·setValues)는 두지 않는다. moved 갱신과 단계 범위 제한을 건너뛰는 통로가 된다
type MoveInState = MoveInFields & {
  goNext: () => void;
  goPrev: () => void;
  goTo: (step: RideStep) => void;
  switchMode: () => void;
  getOff: (stem: StemId) => void;
  showCard: () => void;
  showMap: () => void;
  changePose: (pose: string) => void;
  reset: () => void;
};

export const { Provider: MoveInStoreProvider, useStore: useMoveInStore } =
  createStore<MoveInState>((init) => (set) => ({
    ...initialState,
    ...init,
    goNext: () =>
      set((state) => ({
        stepIndex: Math.min(state.stepIndex + 1, RIDE_STEPS.length - 1),
        moved: true,
      })),
    goPrev: () => set((state) => ({ stepIndex: Math.max(state.stepIndex - 1, 0), moved: true })),
    goTo: (step) => set({ stepIndex: RIDE_STEPS.indexOf(step), moved: true }),
    // 택시 단계는 건드리지 않아야 신청서에 갔다 돌아와도 하던 질문에서 이어 간다
    switchMode: () =>
      set((state) => {
        const next = state.view === 'ride' ? 'apply' : 'ride';
        return { view: next, mode: next };
      }),
    getOff: (stem) => set({ view: 'arrive', stem }),
    showCard: () => set({ view: 'card' }),
    showMap: () => set({ view: 'map' }),
    changePose: (pose) => set({ pose }),
    // 다시 하기는 마지막으로 고른 길로 돌아가서 mode 는 남긴다.
    // 택시로 돌아온 greet 는 첫 버튼에 초점을 줘야 해서 moved 는 true 로 둔다
    reset: () =>
      set((state) => ({ ...initialState, mode: state.mode, view: state.mode, moved: true })),
  }));
