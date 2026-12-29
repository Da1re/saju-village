import { useIsFriend } from '../../hooks';
import { CardActions } from './actions';
import { CardFacts } from './card-facts';
import { CardHeader } from './card-header';
import { CardMate } from './card-mate';
import { CardName } from './card-name';
import { CardPhoto } from './card-photo';
import { CardSheet } from './card-sheet';

export function CardContainer() {
  const isFriend = useIsFriend();
  // 친구 주민증에는 생일 줄이 없어 생일 기준 이야기를 빼고 첫 문장만 둔다
  const notice = isFriend
    ? '재미로 보는 결과예요.'
    : '재미로 보는 결과예요. 밤 11시 넘어 태어났다면 다음 날 생일로 보는 방식도 있어요.';

  return (
    <div className="grid min-h-dvh place-items-center px-4 pt-6 pb-9">
      <div className="w-[min(100%,430px)] min-[800px]:w-[min(100%,860px)]">
        {isFriend && (
          <p
            id="friend-note"
            className="mx-auto mb-3 w-fit rounded-[18px] border-3 border-line bg-cream px-4 py-1.5 text-center"
          >
            친구가 보낸 주민증이에요
          </p>
        )}
        <CardSheet>
          <CardHeader />
          <CardPhoto />
          <CardName />
          <CardFacts />
          <CardMate />
          <small className="block border-t-[1.5px] border-dashed border-rule px-1 pt-2.5 text-sm/[1.55] text-soft min-[800px]:[grid-area:5/2/6/3] min-[800px]:self-end">
            {notice}
          </small>
        </CardSheet>
        <CardActions />
      </div>
    </div>
  );
}
