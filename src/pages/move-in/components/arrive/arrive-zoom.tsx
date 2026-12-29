import type { CSSProperties } from 'react';
import { useResident } from '../../hooks';
import { getSceneSrc, getTypeProfile } from '../../utils';

/**
 * 기본 transform 이 끝 모양(내 마을 2.3배 확대)이고 fly 는 섬 전체 모양에서 출발만 한다. 동작 줄이기에서는 바로 끝 모양이 보인다.
 * clamp 는 가장자리 마을에서도 지도 밖 바다가 보이지 않게 가두고, 높이는 화면이 아니라 컨테이너 높이(620px 하한)를 써야 낮은 화면에서 아래 띠가 생기지 않는다
 */
export function ArriveZoom() {
  const { type } = useResident();
  const [x, y] = getTypeProfile(type).spot;

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-sea">
      <img
        src={getSceneSrc('map')}
        width={2048}
        height={2048}
        alt=""
        style={{ '--x': x, '--y': y } as CSSProperties}
        className="absolute top-0 left-0 size-[100dvmax] max-w-none origin-top-left [transform:translate(clamp(100dvw_-_230dvmax,50dvw_-_var(--x)_*_230dvmax,0px),clamp(max(100dvh,620px)_-_230dvmax,max(100dvh,620px)_*_0.56_-_var(--y)_*_230dvmax,0px))_scale(2.3)] motion-safe:animate-fly"
      />
    </div>
  );
}
