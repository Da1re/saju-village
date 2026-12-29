import type { ShareCardData } from '@/pages/move-in/models';
import type { CardColors } from '../read-card-colors';
import { drawText, gameFont } from './draw-text';
import { CONTENT_LEFT } from './layout';

export function drawHeader(
  ctx: CanvasRenderingContext2D,
  data: ShareCardData,
  colors: CardColors,
): void {
  // 유형이 없으면 천간 표기만 남긴다
  const badge = [data.stemLabel, data.type].filter(Boolean).join(' · ');

  drawText(ctx, `${data.village} 주민증`, CONTENT_LEFT, 150, {
    font: gameFont(800, 40),
    color: colors.ink,
    align: 'left',
  });
  drawText(ctx, badge, 972, 150, { font: gameFont(700, 34), color: colors.soft, align: 'right' });
}
