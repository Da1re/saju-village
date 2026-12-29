export interface TextStyle {
  font: string;
  color: string;
  align: CanvasTextAlign;
}

/** 천간 한자는 Google 글꼴 조각에 거의 없어서 기기 글꼴로 이어 받게 대체 목록을 붙인다 */
export function gameFont(weight: 700 | 800, size: number): string {
  return `${weight} ${size}px "Nanum Gothic", "Apple SD Gothic Neo", sans-serif`;
}

export function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  style: TextStyle,
): void {
  ctx.font = style.font;
  ctx.fillStyle = style.color;
  ctx.textAlign = style.align;
  ctx.fillText(text, x, y);
}
