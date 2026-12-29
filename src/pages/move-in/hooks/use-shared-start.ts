import { useState } from 'react';
import type { ComponentProps } from 'react';
import type { MoveInStoreProvider } from '../store';
import { readShareParams } from '../utils';

type MoveInStart = ComponentProps<typeof MoveInStoreProvider>['initialState'];

/**
 * 스토어는 초기값을 처음 한 번만 읽어서 링크도 첫 렌더에 한 번만 읽으면 된다.
 * StrictMode 에서 초기화 함수가 두 번 불리므로 여기서 주소를 고치지 않는다. 쿼리는 다시 시작할 때 지운다
 */
export function useSharedStart(): MoveInStart {
  const [start] = useState<MoveInStart>(() => {
    const shared = readShareParams(window.location.search);
    if (!shared) return {};

    return { view: 'card', stem: shared.stem, friend: { type: shared.type } };
  });

  return start;
}
