import type { KeyboardEvent } from 'react';
import type { TypeCode } from '../../constants';
import { useMapStore } from '../../store';
import { getRovingSpot } from '../../utils';

/**
 * 이름표 16개를 다 Tab 으로 지나지 않게 하나만 Tab 자리로 두고 화살표로 옮긴다(도구 모음 방식).
 * 화살표는 초점만 옮기고 고르기는 Enter·Space·클릭으로 한다. 옮길 때마다 고르면 마을 소개가 계속 읽힌다
 */
export function useSpotRoving(type: TypeCode) {
  const isTabStop = useMapStore((state) => state.tabSpot === type);
  const focusSpot = useMapStore((state) => state.focusSpot);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    // Alt·Cmd·Ctrl 과 같이 누른 화살표는 뒤로 가기 같은 브라우저 단축키라 막지 않는다
    if (event.altKey || event.metaKey || event.ctrlKey) return;

    const next = getRovingSpot(type, event.key);
    if (!next) return;

    // 화살표가 지도 판까지 스크롤하지 않게 막는다. 초점을 옮기면 그 이름표가 보이게 알아서 스크롤된다
    event.preventDefault();
    event.currentTarget
      .closest('[role="toolbar"]')
      ?.querySelector<HTMLButtonElement>(`[data-spot="${next}"]`)
      ?.focus();
  };

  return {
    tabIndex: isTabStop ? 0 : -1,
    onFocus: () => focusSpot(type),
    onKeyDown,
  };
}
