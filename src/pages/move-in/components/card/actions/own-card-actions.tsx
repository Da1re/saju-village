import { useRestartRide } from '@/pages/move-in/hooks';
import { useMoveInStore } from '@/pages/move-in/store';
import { useShareImage, useShareLink } from '../share';
import { useCardPose } from '../use-card-pose';
import { CardActionButton } from './card-action-button';
import { CardToast } from './card-toast';
import { useMountGuard } from './use-mount-guard';
import { useToast } from './use-toast';

export function OwnCardActions() {
  const { toast, notify } = useToast();
  const shareImage = useShareImage(notify);
  const shareLink = useShareLink(notify);
  const { showNext } = useCardPose();
  const showMap = useMoveInStore((state) => state.showMap);
  const restart = useRestartRide();
  const guard = useMountGuard();

  return (
    <div className="relative mt-4.5 grid gap-2.5 min-[800px]:mx-auto min-[800px]:w-[400px]">
      <div className="flex gap-2.5">
        <CardActionButton onClick={guard(shareImage)}>이미지 저장</CardActionButton>
        <CardActionButton onClick={guard(shareLink)}>링크 공유</CardActionButton>
      </div>
      <div className="flex gap-2.5">
        <CardActionButton onClick={guard(showNext)}>다른 포즈</CardActionButton>
        <CardActionButton onClick={guard(showMap)}>마을 지도</CardActionButton>
        <CardActionButton onClick={guard(restart)}>다시 하기</CardActionButton>
      </div>
      <CardToast toast={toast} />
    </div>
  );
}
