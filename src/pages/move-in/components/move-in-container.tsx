import type { ComponentType, CSSProperties } from 'react';
import { useMoveInStore } from '../store';
import type { MoveInView } from '../store';
import { getCheckColor } from '../utils';
import { ApplyContainer } from './apply';
import { ArriveContainer } from './arrive';
import { CardContainer } from './card';
import { MapContainer } from './map';
import { MoveInBar } from './move-in-bar';
import { RideContainer } from './ride';

/** 렌더 중에 컴포넌트를 고르면 화면 상태가 날아갈 수 있어 모듈 레벨 맵에서 꺼내 쓴다 */
const SCREENS: Record<MoveInView, ComponentType> = {
  ride: RideContainer,
  apply: ApplyContainer,
  arrive: ArriveContainer,
  card: CardContainer,
  map: MapContainer,
};

function MoveInScreen() {
  const view = useMoveInStore((state) => state.view);
  const Screen = SCREENS[view];

  return <Screen />;
}

/** 체크 색은 주민증에서 내 고양이 색으로 바뀌어서 document 가 아니라 이 루트의 --check 변수로 둔다 */
export function MoveInContainer() {
  const view = useMoveInStore((state) => state.view);
  const stem = useMoveInStore((state) => state.stem);

  return (
    <div
      style={{ '--check': getCheckColor(view, stem) } as CSSProperties}
      className="min-h-dvh [background:linear-gradient(90deg,color-mix(in_srgb,var(--check)_48%,transparent)_50%,transparent_50%)_0_0/44px_44px_fixed,linear-gradient(color-mix(in_srgb,var(--check)_48%,transparent)_50%,transparent_50%)_0_0/44px_44px_fixed,var(--color-white)]"
    >
      {/* 버튼 줄이 화면 밖에 있어야 택시와 신청서를 오가도 토글 요소가 남아 초점이 유지된다 */}
      <MoveInBar />
      <MoveInScreen />
    </div>
  );
}
