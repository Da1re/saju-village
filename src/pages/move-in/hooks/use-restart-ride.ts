import { useFormContext } from 'react-hook-form';
import type { MoveInFormValues } from '../models';
import { useMoveInStore } from '../store';

export function useRestartRide() {
  const { reset: resetForm } = useFormContext<MoveInFormValues>();
  const resetStore = useMoveInStore((state) => state.reset);

  const restart = () => {
    resetForm();
    resetStore();
    // 주민증은 길어서 아래쪽 버튼으로 다시 하면 택시 화면이 스크롤된 채로 열린다
    window.scrollTo(0, 0);
  };

  return restart;
}
