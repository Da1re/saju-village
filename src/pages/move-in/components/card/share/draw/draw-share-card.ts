import type { ShareCardData } from '@/pages/move-in/models';
import type { CardColors } from '../read-card-colors';
import { drawBackground } from './draw-background';
import { drawFooter } from './draw-footer';
import { drawHeader } from './draw-header';
import { drawMate } from './draw-mate';
import { drawName } from './draw-name';
import { drawPaper } from './draw-paper';
import { drawPhoto } from './draw-photo';

export interface ShareImages {
  photo: HTMLImageElement;
  mate: HTMLImageElement;
}

/** 나중에 그린 것이 위에 덮여서 배경 → 종이 → 내용 순서를 지킨다. 도장은 사진 위에 와야 한다 */
export function drawShareCard(
  ctx: CanvasRenderingContext2D,
  data: ShareCardData,
  images: ShareImages,
  colors: CardColors,
): void {
  drawBackground(ctx, data.checkColor, colors);
  drawPaper(ctx, colors);
  drawHeader(ctx, data, colors);
  drawPhoto(ctx, images.photo, data.photoColor, colors);
  drawName(ctx, data, colors);
  drawMate(ctx, data.mate, images.mate, colors);
  drawFooter(ctx, data.notice, colors);
}
