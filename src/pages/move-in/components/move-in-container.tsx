import { useMoveInStore } from '../store';
import { ArrivePlaceholder } from './arrive';
import { RideContainer } from './ride';

function MoveInScreen() {
  const view = useMoveInStore((state) => state.view);
  if (view === 'arrive') return <ArrivePlaceholder />;

  return <RideContainer />;
}

/** 체크 색은 화면마다 바뀔 예정이라 document 가 아니라 이 루트의 --check 변수로 둔다 */
export function MoveInContainer() {
  return (
    <div className="min-h-dvh [--check:var(--color-check)] [background:linear-gradient(90deg,color-mix(in_srgb,var(--check)_48%,transparent)_50%,transparent_50%)_0_0/44px_44px_fixed,linear-gradient(color-mix(in_srgb,var(--check)_48%,transparent)_50%,transparent_50%)_0_0/44px_44px_fixed,var(--color-white)]">
      <MoveInScreen />
    </div>
  );
}
