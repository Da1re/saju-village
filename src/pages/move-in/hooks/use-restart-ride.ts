import { useFormContext } from 'react-hook-form';
import type { MoveInFormValues } from '../models';
import { useMoveInStore } from '../store';

export function useRestartRide() {
  const { reset: resetForm } = useFormContext<MoveInFormValues>();
  const resetStore = useMoveInStore((state) => state.reset);

  const restart = () => {
    resetForm();
    resetStore();
    // 친구 링크로 왔다가 다시 시작하면 새로 고침해도 친구 주민증이 다시 뜨지 않게 쿼리를 지운다. 기록은 늘리지 않는다
    window.history.replaceState(null, '', window.location.pathname);
    // 주민증은 길어서 아래쪽 버튼으로 다시 하면 택시 화면이 스크롤된 채로 열린다
    window.scrollTo(0, 0);
  };

  return restart;
}
