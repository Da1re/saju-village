import type { CardColors } from '../read-card-colors';

/** 화면 체크무늬처럼 세로 띠와 가로 띠를 반투명으로 겹쳐 띠가 만나는 칸이 더 진하게 한다 */
export function drawBackground(
  ctx: CanvasRenderingContext2D,
  checkColor: string,
  colors: CardColors,
): void {
  const { width, height } = ctx.canvas;
  ctx.fillStyle = colors.white;
  ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = 0.48;
  ctx.fillStyle = checkColor;
  for (let x = 0; x < width; x += 60) ctx.fillRect(x, 0, 30, height);
  for (let y = 0; y < height; y += 60) ctx.fillRect(0, y, width, 30);
  ctx.globalAlpha = 1;
}
