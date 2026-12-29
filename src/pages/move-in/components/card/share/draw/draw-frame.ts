import { roundRectPath } from './round-rect-path';

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  /** 테두리 굵기. 화면처럼 상자 안쪽으로 들어온다 */
  thickness: number;
}

function insetPath(ctx: CanvasRenderingContext2D, frame: Frame): void {
  const { x, y, w, h, radius, thickness: t } = frame;
  roundRectPath(ctx, x + t, y + t, w - t * 2, h - t * 2, radius - t);
}

/** 선을 경로 가운데로 그으면 절반이 상자 밖으로 나가서, 바깥 면을 선 색으로 채우고 안쪽 면을 다시 채운다 */
export function fillFrame(
  ctx: CanvasRenderingContext2D,
  frame: Frame,
  lineColor: string,
  fillColor: string,
): void {
  roundRectPath(ctx, frame.x, frame.y, frame.w, frame.h, frame.radius);
  ctx.fillStyle = lineColor;
  ctx.fill();
  insetPath(ctx, frame);
  ctx.fillStyle = fillColor;
  ctx.fill();
}

/** 주민증 사진처럼 둥근 안쪽 면 밖으로 그림 모서리가 삐져나오지 않게 잘라서 그린다 */
export function drawFramedImage(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  frame: Frame,
  lineColor: string,
  fillColor: string,
): void {
  const { x, y, w, h, thickness: t } = frame;
  fillFrame(ctx, frame, lineColor, fillColor);
  ctx.save();
  insetPath(ctx, frame);
  ctx.clip();
  ctx.drawImage(image, x + t, y + t, w - t * 2, h - t * 2);
  ctx.restore();
}
