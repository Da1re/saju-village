import { canUseShareSheet } from './can-use-share-sheet';
import { isShareBlocked, isShareDismissed } from './share-errors';

interface DeliverOptions {
  /** 그림을 기다린 뒤 건네는지. 기다린 사이 누른 동작의 유효 시간이 지나 막혔을 때만 다시 누르면 열린다 */
  waited: boolean;
}

function downloadFile(file: File, notify: (text: string) => void): void {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = file.name;
  link.click();
  // 바로 지우면 내려받기가 시작되기 전에 주소가 사라지는 브라우저가 있어 넉넉히 두었다 지운다
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  notify('이미지를 내려받았어요');
}

function canShareFile(file: File): boolean {
  return canUseShareSheet() && navigator.canShare?.({ files: [file] }) === true;
}

/**
 * 손가락 화면이고 파일 공유가 되면 공유창으로, 아니면 내려받기로 건넨다.
 * 공유창 promise 가 끝나지 않는 iOS 가 있어 기다리며 버튼을 잠그지 않는다
 */
export function deliverShareFile(
  file: File,
  notify: (text: string) => void,
  { waited }: DeliverOptions,
): void {
  if (!canShareFile(file)) {
    downloadFile(file, notify);
    return;
  }

  navigator.share({ files: [file], title: '사주 마을' }).catch((error: unknown) => {
    if (isShareDismissed(error)) return;
    // 기다린 뒤 막힌 것은 그림이 남아 있어 다시 누르면 바로 열린다. 기다리지 않고도 막혔으면 다시 눌러도 같아서 내려받는다
    if (waited && isShareBlocked(error)) {
      notify('한 번 더 눌러 주세요');
      return;
    }
    downloadFile(file, notify);
  });
}
