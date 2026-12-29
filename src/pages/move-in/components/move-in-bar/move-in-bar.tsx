import { useSwitchMode } from '../../hooks';
import { ChipButton } from '../../shared';
import { useMoveInStore } from '../../store';
import { usePrevStep } from './use-prev-step';

/** 화면보다 먼저 그려야 Tab 순서가 이전 → 토글 → 화면이 된다. 택시와 신청서에서만 보인다 */
export function MoveInBar() {
  const view = useMoveInStore((state) => state.view);
  const stepIndex = useMoveInStore((state) => state.stepIndex);
  const handlePrev = usePrevStep();
  const switchView = useSwitchMode();
  if (view !== 'ride' && view !== 'apply') return null;

  return (
    // 바는 화면 위를 가로지르므로 클릭은 뒤로 흘려보내고 버튼만 받는다
    <div className="pointer-events-none fixed top-3.5 left-1/2 z-5 flex w-[min(100%,max(56.25dvh,360px))] -translate-x-1/2 justify-between px-3.5">
      {view === 'ride' && stepIndex > 0 && (
        <ChipButton onClick={handlePrev} className="pointer-events-auto">
          이전
        </ChipButton>
      )}
      {/* 화면마다 다른 버튼을 그리면 요소가 바뀌어 초점을 잃는다. 버튼 하나에 글자만 바꾼다 */}
      <ChipButton onClick={switchView} className="pointer-events-auto ml-auto">
        {view === 'ride' ? '바로 쓰기' : '택시 타고 가기'}
      </ChipButton>
    </div>
  );
}
