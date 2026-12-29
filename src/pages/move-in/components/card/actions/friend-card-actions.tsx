import { useRestartRide } from '@/pages/move-in/hooks';
import { useMoveInStore } from '@/pages/move-in/store';
import { useCardPose } from '../use-card-pose';
import { CardActionButton } from './card-action-button';
import { useMountGuard } from './use-mount-guard';

/** 친구 결과를 내 것처럼 저장·공유하지 않게 저장·공유 버튼을 두지 않고, 다시 하기 대신 처음 택시부터 시작하게 한다 */
export function FriendCardActions() {
  const { showNext } = useCardPose();
  const showMap = useMoveInStore((state) => state.showMap);
  const restart = useRestartRide();
  const guard = useMountGuard();

  return (
    <div className="mt-4.5 flex gap-2.5 min-[800px]:mx-auto min-[800px]:w-[400px]">
      <CardActionButton onClick={guard(showNext)}>다른 포즈</CardActionButton>
      <CardActionButton onClick={guard(showMap)}>마을 지도</CardActionButton>
      <CardActionButton onClick={guard(restart)}>나도 이사 가기</CardActionButton>
    </div>
  );
}
