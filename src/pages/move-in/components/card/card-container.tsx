import { CardActions } from './card-actions';
import { CardFacts } from './card-facts';
import { CardHeader } from './card-header';
import { CardMate } from './card-mate';
import { CardName } from './card-name';
import { CardPhoto } from './card-photo';
import { CardSheet } from './card-sheet';

export function CardContainer() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 pt-6 pb-9">
      <div className="w-[min(100%,430px)] min-[800px]:w-[min(100%,860px)]">
        <CardSheet>
          <CardHeader />
          <CardPhoto />
          <CardName />
          <CardFacts />
          <CardMate />
          <small className="block border-t-[1.5px] border-dashed border-rule px-1 pt-2.5 text-sm/[1.55] text-soft min-[800px]:[grid-area:5/2/6/3] min-[800px]:self-end">
            재미로 보는 결과예요. 밤 11시 넘어 태어났다면 다음 날 생일로 보는 방식도 있어요.
          </small>
        </CardSheet>
        <CardActions />
      </div>
    </div>
  );
}
