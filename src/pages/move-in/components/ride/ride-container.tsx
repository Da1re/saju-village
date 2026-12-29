import { useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import { ReplyForm } from '../ride-reply';
import { RideStage } from './ride-stage';

export function RideContainer() {
  const stepIndex = useMoveInStore((state) => state.stepIndex);
  const goPrev = useMoveInStore((state) => state.goPrev);
  const { clearErrors } = useFormContext<MoveInFormValues>();
  const prevAt = useRef(0);

  // 이전 버튼은 단계가 바뀌어도 같은 자리에 있어서 더블클릭하면 두 단계를 건너뛴다
  const handlePrev = () => {
    const now = performance.now();
    if (now - prevAt.current < 300) return;

    prevAt.current = now;
    clearErrors('root.ride');
    goPrev();
  };

  return (
    <>
      {/* 오른쪽은 "바로 쓰기"(할 일 6) 자리라 비워 둔다. 바는 칸 너비만큼만 클릭을 받는다 */}
      <div className="pointer-events-none fixed top-3.5 left-1/2 z-5 flex w-[min(100%,max(56.25dvh,360px))] -translate-x-1/2 justify-between px-3.5">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={handlePrev}
            className="pointer-events-auto min-h-11 rounded-[22px] border-3 border-line bg-cream px-4 text-base font-extrabold text-line hover:bg-white"
          >
            이전
          </button>
        )}
      </div>
      {/* vh 대신 dvh: 모바일 사파리 주소창이 대화창을 가리지 않게 한다 */}
      <div className="relative mx-auto h-[max(100dvh,640px)] w-[min(100%,max(56.25dvh,360px))] overflow-hidden bg-cab min-[700px]:shadow-cab">
        <RideStage replySlot={<ReplyForm />} />
      </div>
    </>
  );
}
