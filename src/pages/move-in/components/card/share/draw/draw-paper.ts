import type { CardColors } from '../read-card-colors';
import { fillFrame } from './draw-frame';
import { roundRectPath } from './round-rect-path';

/**
 * 주민증 종이 그림자 토큰은 Tailwind 가 클래스 안에 값을 풀어 넣어 :root 에서 읽을 수 없다. 그래서 화면 값의 2배를 여기 둔다.
 * 사파리는 캔버스 효과 속성을 지원하지 않아 그림자 속성으로 그린다
 */
export function drawPaper(ctx: CanvasRenderingContext2D, colors: CardColors): void {
  // 안쪽 면까지 그림자를 주면 아래 테두리가 두 번 어두워져서 바깥 면 한 번만 그림자를 주고 되돌린다
  ctx.save();
  ctx.shadowOffsetY = 28;
  ctx.shadowBlur = 60;
  ctx.shadowColor = '#58422f33';
  roundRectPath(ctx, 60, 60, 960, 1230, 48);
  ctx.fillStyle = colors.line;
  ctx.fill();
  ctx.restore();
  fillFrame(
    ctx,
    { x: 60, y: 60, w: 960, h: 1230, radius: 48, thickness: 6 },
    colors.line,
    colors.cream,
  );
}
