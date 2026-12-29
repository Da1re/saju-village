import { useEffect, useRef } from 'react';

export function useMountGuard(): (action: () => void) => () => void {
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  // 800px 이상에서는 "주민증 받기" 자리에 내 주민증 윗줄("이미지 저장"·"링크 공유")이 온다.
  // 더블클릭의 두 번째가 그 버튼으로 떨어져 저장·공유가 열리지 않게, 버튼 줄이 나타난 직후 300ms 는 다섯 버튼 모두 무시한다
  const guard = (action: () => void) => () => {
    if (performance.now() - mountedAt.current < 300) return;
    action();
  };

  return guard;
}
