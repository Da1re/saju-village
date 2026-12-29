import { POSES } from '../../constants';
import { useResident } from '../../hooks';
import { useMoveInStore } from '../../store';
import { getFirstPose, getNextPose } from '../../utils';

/** 사진·대사·"다른 포즈" 버튼이 같은 포즈를 봐야 해서 스토어에 두고 각자 이 훅으로 읽는다 */
export function useCardPose() {
  const { stem, type } = useResident();
  const storedPose = useMoveInStore((state) => state.pose);
  const changePose = useMoveInStore((state) => state.changePose);
  const pose = storedPose ?? getFirstPose(stem, type);

  const showNext = () => changePose(getNextPose(POSES[stem], pose));

  return { pose, showNext };
}
