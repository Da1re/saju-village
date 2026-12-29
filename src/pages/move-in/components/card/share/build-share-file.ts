import type { StemId } from '@/pages/move-in/constants';
import type { ShareCardData } from '@/pages/move-in/models';
import { drawShareCard } from './draw';
import { loadImage } from './load-image';
import { readCardColors } from './read-card-colors';

/** 먼저 끝난 쪽으로 정해진 뒤에도 타이머가 남아 돌지 않게 race 가 끝나면 지운다 */
function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  let timer = 0;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error(message)), ms);
  });

  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timer));
}

/**
 * 웹 글꼴은 굵기마다, 글자 조각마다 따로 받는다. 덜 받은 채로 그리면 기본 글꼴로 찍혀서 굵기별로 그릴 글자를 모아 받는다.
 * 그리기 함수에서 글자나 굵기를 바꾸면 여기 목록도 같이 바꾼다
 */
function loadFonts(data: ShareCardData): Promise<unknown> {
  const heavyText = [data.village, '주민증', data.name, '제일 잘 맞는 이웃', data.mate.name];
  const boldText = [
    data.stemLabel,
    data.type ?? '',
    '·',
    data.adjective,
    '입주확인',
    data.mate.adjective,
    data.mate.home,
    data.notice,
  ];
  const fonts = Promise.all([
    // 그리는 글자에는 낱말 사이 공백이 있어서 공백이 든 라틴 조각까지 받게 공백으로 잇는다
    document.fonts.load('800 40px "Nanum Gothic"', heavyText.join(' ')),
    document.fonts.load('700 36px "Nanum Gothic"', boldText.join(' ')),
    document.fonts.load('700 46px Gaegu', `${data.line}…`),
  ]);

  // 글꼴 서버가 늦으면 기본 글꼴로 그리지 않고 실패로 넘겨 다시 누르게 한다
  return withTimeout(fonts, 3000, '글꼴을 제때 받지 못했습니다.');
}

function toPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('이미지를 만들지 못했습니다.'));
        return;
      }
      resolve(blob);
    }, 'image/png');
  });
}

/** 파일 이름에는 주민 id 만 쓴다. 생일은 받지도 않는다 */
export async function buildShareFile(data: ShareCardData, stem: StemId): Promise<File> {
  const colors = readCardColors();
  const [photo, mate] = await Promise.all([
    loadImage(data.poseSrc),
    loadImage(data.mate.poseSrc),
    loadFonts(data),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('캔버스를 쓸 수 없습니다.');

  ctx.imageSmoothingQuality = 'high';
  try {
    drawShareCard(ctx, data, { photo, mate }, colors);
    const blob = await toPngBlob(canvas);

    // 공유창은 파일 종류를 이름이 아니라 type 으로 가려서 빠뜨리면 이미지로 받지 않는다
    return new File([blob], `saju-village-${stem}.png`, { type: 'image/png' });
  } finally {
    // iOS 사파리는 캔버스 메모리 합계 제한이 있고 회수가 늦어서, 포즈를 여러 번 넘기면 만들기가 실패할 수 있다. 다 쓴 캔버스는 바로 놓아준다
    canvas.width = 0;
    canvas.height = 0;
  }
}
