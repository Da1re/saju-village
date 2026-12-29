import type { CardColors } from '../read-card-colors';
import { drawFramedImage } from './draw-frame';
import { drawText, gameFont } from './draw-text';
import type { TextStyle } from './draw-text';

function fillCircle(ctx: CanvasRenderingContext2D, radius: number, color: string): void {
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

/** 화면 도장처럼 기울이려고 도장 가운데로 옮겨 돌린 뒤 그리고, 다음 그리기에 남지 않게 되돌린다 */
function drawStamp(ctx: CanvasRenderingContext2D, colors: CardColors): void {
  const style: TextStyle = { font: gameFont(700, 36), color: colors.red, align: 'center' };

  ctx.save();
  ctx.translate(750, 595);
  ctx.rotate((-14 * Math.PI) / 180);
  fillCircle(ctx, 85, colors.red);
  fillCircle(ctx, 79, colors.paper);
  ctx.beginPath();
  ctx.arc(0, 0, 71, 0, Math.PI * 2);
  ctx.lineWidth = 3;
  ctx.strokeStyle = colors.red;
  ctx.stroke();
  ctx.textBaseline = 'middle';
  drawText(ctx, '입주', 0, -21, style);
  drawText(ctx, '확인', 0, 21, style);
  ctx.restore();
}

export function drawPhoto(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  photoColor: string,
  colors: CardColors,
): void {
  const frame = { x: 320, y: 190, w: 440, h: 440, radius: 36, thickness: 6 };

  drawFramedImage(ctx, image, frame, colors.line, photoColor);
  drawStamp(ctx, colors);
}
