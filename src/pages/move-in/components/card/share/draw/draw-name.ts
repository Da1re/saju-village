import type { ShareCardData } from '@/pages/move-in/models';
import { wrapText } from '@/pages/move-in/utils';
import type { CardColors } from '../read-card-colors';
import { drawText, gameFont } from './draw-text';
import type { TextStyle } from './draw-text';
import { CENTER_X } from './layout';

function drawLine(ctx: CanvasRenderingContext2D, line: string, color: string): void {
  const style: TextStyle = {
    font: '700 46px Gaegu, "Apple SD Gothic Neo", sans-serif',
    color,
    align: 'center',
  };
  // 넓이는 그릴 글꼴로 재야 해서 글꼴을 먼저 정한다
  ctx.font = style.font;
  const lines = wrapText(line, 864, (text) => ctx.measureText(text).width, 2);

  lines.forEach((text, index) => drawText(ctx, text, CENTER_X, 850 + index * 56, style));
}

/** 수식어가 없어도 이름 자리는 그대로 둔다. 빈 글자는 그려도 아무것도 찍히지 않는다 */
export function drawName(
  ctx: CanvasRenderingContext2D,
  data: ShareCardData,
  colors: CardColors,
): void {
  drawText(ctx, data.adjective, CENTER_X, 700, {
    font: gameFont(700, 36),
    color: colors.soft,
    align: 'center',
  });
  drawText(ctx, data.name, CENTER_X, 775, {
    font: gameFont(800, 64),
    color: colors.ink,
    align: 'center',
  });
  drawLine(ctx, data.line, colors.pen);
}
