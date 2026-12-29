import { ReplyForm } from '../ride-reply';
import { RideStage } from './ride-stage';

export function RideContainer() {
  return (
    // vh 대신 dvh: 모바일 사파리 주소창이 대화창을 가리지 않게 한다
    <div className="relative mx-auto h-[max(100dvh,640px)] w-[min(100%,max(56.25dvh,360px))] overflow-hidden bg-cab min-[700px]:shadow-cab">
      <RideStage replySlot={<ReplyForm />} />
    </div>
  );
}
