import { useFormContext } from 'react-hook-form';
import type { MoveInFormValues } from '../models';
import { useMoveInStore } from '../store';

export function useSwitchMode() {
  const { clearErrors } = useFormContext<MoveInFormValues>();
  const switchMode = useMoveInStore((state) => state.switchMode);

  const switchView = () => {
    // 택시 오류(root.ride)와 신청서 오류(root.apply)가 건너간 화면에 남지 않게 둘 다 지운다
    clearErrors('root');
    switchMode();
    // 신청서는 길어서 아래쪽까지 내려간 채로 바꾸면 택시 화면이 스크롤된 채로 열린다
    window.scrollTo(0, 0);
  };

  return switchView;
}
