import { useEffect, useRef } from 'react';
import { useRestartRide } from '../../hooks';
import { useMoveInStore } from '../../store';
import { CardActionButton } from './card-action-button';
import { useCardPose } from './use-card-pose';

export function CardActions() {
  const { showNext } = useCardPose();
  const restart = useRestartRide();
  const showMap = useMoveInStore((state) => state.showMap);
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  // 800px 이상에서는 "주민증 받기"와 이 버튼 줄이 같은 자리에 있다. 더블클릭의 두 번째가 "다시 하기"로 떨어져 결과가 날아가지 않게 나타난 직후 300ms 는 무시한다
  const guard = (action: () => void) => () => {
    if (performance.now() - mountedAt.current < 300) return;
    action();
  };

  return (
    <div className="mt-4.5 flex gap-2.5 min-[800px]:mx-auto min-[800px]:w-[400px]">
      <CardActionButton onClick={guard(showNext)}>다른 포즈</CardActionButton>
      <CardActionButton onClick={guard(showMap)}>마을 지도</CardActionButton>
      <CardActionButton onClick={guard(restart)}>다시 하기</CardActionButton>
    </div>
  );
}
