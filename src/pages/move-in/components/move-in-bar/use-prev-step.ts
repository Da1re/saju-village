import { useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';

export function usePrevStep() {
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

  return handlePrev;
}
