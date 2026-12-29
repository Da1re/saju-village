import type { ReactNode } from 'react';
import { RideDialog } from './ride-dialog';
import { RideScene } from './ride-scene';
import { useRideLine } from './use-ride-line';
import { useTypewriter } from './use-typewriter';

interface RideStageProps {
  replySlot: ReactNode;
}

/**
 * 36ms 마다 도는 타이핑 리렌더를 이 컴포넌트에 가둔다. 대답 영역은 부모가 만든 노드를 slot 으로 받아 다시 그려지지 않는다.
 * 여기에 key 를 걸면 단계마다 풍경·덜컹 애니메이션이 처음으로 튄다
 */
export function RideStage({ replySlot }: RideStageProps) {
  const line = useRideLine();
  const { shown, mouthOpen, skip } = useTypewriter(line);

  return (
    <>
      <RideScene mouthOpen={mouthOpen} />
      <div className="absolute inset-x-3 bottom-4 flex flex-col text-line">
        <RideDialog line={line} shown={shown} onSkip={skip} />
        {replySlot}
      </div>
    </>
  );
}
