import { useLayoutEffect, useRef } from 'react';
import { FALLBACK_SPOT, TYPE_CODES } from '../../constants';
import { useResident } from '../../hooks';
import { getSceneSrc, getSpotLodger, getTypeProfile } from '../../utils';
import { MapSpot } from './map-spot';

export function MapSheet() {
  const resident = useResident();
  const panRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [x, y] = getTypeProfile(resident.type ?? FALLBACK_SPOT).spot;

  // 그리기 전에 옮겨야 왼쪽 위 화면이 한 번 보였다가 튀지 않는다. 고른 마을이 아니라 들어갈 때 마을 자리라서 지도에 있는 동안 한 번만 돈다.
  // 지도 크기는 정사각 비율로 정해져 그림이 오기 전에도 자리가 맞다
  useLayoutEffect(() => {
    const pan = panRef.current;
    const sheet = sheetRef.current;
    if (!pan || !sheet) return;

    pan.scrollTo({
      left: sheet.offsetLeft + x * sheet.offsetWidth - pan.clientWidth / 2,
      top: sheet.offsetTop + y * sheet.offsetHeight - pan.clientHeight / 2,
      behavior: 'instant',
    });
  }, [x, y]);

  return (
    // 초점을 따라 스크롤될 때 이름표가 왼쪽 위 칩 밑에, 모바일에서는 26px 겹치는 아래 판 밑에 숨지 않게 그만큼 비운다. 넘칠 때 가운데 정렬이면 왼쪽·위가 잘려 safe 로 둔다
    <div
      ref={panRef}
      className="relative flex-1 scroll-pt-[72px] scroll-pb-10 scroll-pl-[150px] overflow-auto overscroll-contain scrollbar-none min-[900px]:grid min-[900px]:scroll-pb-0 min-[900px]:place-items-center-safe"
    >
      <div
        ref={sheetRef}
        className="relative mb-6.5 aspect-square w-[max(100%,740px)] min-[900px]:mb-0 min-[900px]:w-[min(100%,100dvh)] min-[900px]:min-w-[640px]"
      >
        <img
          src={getSceneSrc('map')}
          width={2048}
          height={2048}
          alt="네 지역에 마을 열여섯 곳이 있는 섬 지도"
          className="block size-full"
        />
        {/* 이름표 자리를 지도 크기 기준 %로 잡아서 도구 모음도 지도와 같은 크기로 겹친다. z-index 를 주지 않아 이름표 겹침 순서는 그대로다 */}
        <div role="toolbar" aria-label="마을 열여섯 곳" className="absolute inset-0">
          {TYPE_CODES.map((type) => (
            <MapSpot key={type} type={type} lodger={getSpotLodger(type, resident)} />
          ))}
        </div>
      </div>
    </div>
  );
}
