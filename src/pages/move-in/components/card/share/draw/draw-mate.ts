import type { ShareCardData } from '@/pages/move-in/models';
import type { CardColors } from '../read-card-colors';
import { drawFramedImage } from './draw-frame';
import { drawText, gameFont } from './draw-text';
import { CONTENT_LEFT } from './layout';

/** 주민증 이웃 칸 위 점선과 같은 자리다 */
function drawRule(ctx: CanvasRenderingContext2D, color: string): void {
  ctx.beginPath();
  ctx.setLineDash([12, 9]);
  ctx.moveTo(CONTENT_LEFT, 950);
  ctx.lineTo(972, 950);
  ctx.lineWidth = 3;
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.setLineDash([]);
}

export function drawMate(
  ctx: CanvasRenderingContext2D,
  mate: ShareCardData['mate'],
  image: HTMLImageElement,
  colors: CardColors,
): void {
  const frame = { x: CONTENT_LEFT, y: 1040, w: 150, h: 150, radius: 28, thickness: 5 };

  drawRule(ctx, colors.rule);
  drawText(ctx, '제일 잘 맞는 이웃', CONTENT_LEFT, 1010, {
    font: gameFont(800, 36),
    color: colors.ink,
    align: 'left',
  });
  drawFramedImage(ctx, image, frame, colors.line, mate.photoColor);
  drawText(ctx, mate.adjective, 290, 1075, {
    font: gameFont(700, 32),
    color: colors.ink,
    align: 'left',
  });
  drawText(ctx, mate.name, 290, 1130, {
    font: gameFont(800, 48),
    color: colors.ink,
    align: 'left',
  });
  drawText(ctx, mate.home, 290, 1180, {
    font: gameFont(700, 32),
    color: colors.soft,
    align: 'left',
  });
}
