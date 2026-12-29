import { CATS, POSE_LINES } from '../../constants';
import { useMapStore } from '../../store';
import { getFirstPose } from '../../utils';
import { useMapWho } from './use-map-who';

export function MapFolkLine() {
  const spot = useMapStore((state) => state.spot);
  const who = useMapWho();

  return (
    // 고양이나 마을을 바꾸면 대사를 읽어 주도록 늘 렌더하고, 대사 길이가 달라도 아래가 덜컹이지 않게 두 줄 높이를 잡아 둔다.
    // 고양이가 그대로면 대사 글자만 바뀌어 이름 없이 읽혀서 atomic 으로 문단 전체를 읽힌다
    <p aria-live="polite" aria-atomic="true" className="min-h-[3.2em]">
      <b className="mr-1 font-extrabold">{CATS[who].name}</b>{' '}
      {POSE_LINES[who][getFirstPose(who, spot)] ?? ''}
    </p>
  );
}
