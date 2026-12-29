import type { CardColors } from '../read-card-colors';
import { drawText, gameFont } from './draw-text';
import { CENTER_X } from './layout';

export function drawFooter(
  ctx: CanvasRenderingContext2D,
  notice: string,
  colors: CardColors,
): void {
  drawText(ctx, notice, CENTER_X, 1250, {
    font: gameFont(700, 32),
    color: colors.soft,
    align: 'center',
  });
}
