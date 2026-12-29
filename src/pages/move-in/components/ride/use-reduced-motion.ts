import { useSyncExternalStore } from 'react';

let media: MediaQueryList | undefined;

// 모듈을 읽는 순간이 아니라 처음 쓸 때 만들어야 window 가 없는 환경(테스트·빌드)에서 깨지지 않는다.
// 타이핑 중에는 렌더가 잦아서 매번 새로 만들지 않고 하나를 계속 쓴다
function getMedia() {
  media ??= window.matchMedia('(prefers-reduced-motion: reduce)');
  return media;
}

function subscribe(onChange: () => void) {
  const query = getMedia();
  query.addEventListener('change', onChange);

  return () => query.removeEventListener('change', onChange);
}

function getSnapshot() {
  return getMedia().matches;
}

function getServerSnapshot() {
  return false;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
