/**
 * 데스크톱 브라우저에도 공유창이 있지만 링크·이미지 모두 데스크톱은 복사·내려받기로 맞추기로 했다.
 * 그래서 손가락으로 쓰는 화면이고 공유 API 가 있을 때만 공유창을 연다
 */
export function canUseShareSheet(): boolean {
  return window.matchMedia('(pointer: coarse)').matches && typeof navigator.share === 'function';
}
