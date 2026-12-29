import { createContext, use, useState } from 'react';
import type { ReactNode } from 'react';
import { createStore as createZustandStore, useStore as useZustandStore } from 'zustand';
import type { StateCreator, StoreApi } from 'zustand';

interface StoreProviderProps<Init> {
  children: ReactNode;
  initialState?: Init;
}

/**
 * 화면 서브트리마다 스토어 인스턴스를 따로 만든다. 전역 싱글톤이면 화면을 떠나도 값이 남는다.
 * 규칙 문서 예시가 TS 6 strict 에서 컴파일되지 않아 use()·<Context value>·selector 필수로 고쳐 쓴다
 */
export function createStore<T, Init = Partial<T>>(
  initializer: (init: Init) => StateCreator<T, [], []>,
) {
  const StoreContext = createContext<StoreApi<T> | null>(null);

  function Provider({ children, initialState }: StoreProviderProps<Init>) {
    const [store] = useState(() => createZustandStore(initializer(initialState ?? ({} as Init))));

    return <StoreContext value={store}>{children}</StoreContext>;
  }

  // 스토어 전체를 구독하면 아무 값이 바뀌어도 리렌더되므로 selector 를 필수로 받는다
  function useStore<U>(selector: (state: T) => U): U {
    const store = use(StoreContext);
    if (!store) throw new Error('스토어 Provider 밖에서 useStore 를 불렀습니다.');

    return useZustandStore(store, selector);
  }

  return { Provider, useStore };
}
