import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useMapStore } from '../../store';
import { getTypeProfile } from '../../utils';

interface MapInfoProps {
  children: ReactNode;
}

export function MapInfo({ children }: MapInfoProps) {
  const spot = useMapStore((state) => state.spot);
  const { adjective, village } = getTypeProfile(spot);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // 주민증이 통째로 사라져 초점이 body 로 떨어지므로 제목으로 옮긴다. 제목이 지도 뒤에 있어 Tab 한 번이면 고양이 줄로 간다.
  // 마을을 바꿀 때 초점을 뺏지 않게 처음 한 번만 한다
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative z-5 -mt-6.5 rounded-t-board border-t-3 border-line bg-cream py-4 *:px-5 min-[900px]:mt-0 min-[900px]:w-[360px] min-[900px]:rounded-none min-[900px]:border-t-0 min-[900px]:border-l-3 min-[900px]:pt-7">
      {/* 조작 요소가 아니라 키보드로 들어와도 초점 테두리를 띄우지 않는다. 이름과 유형 사이는 공백만 둔다(여백까지 주면 시안 간격의 두 배) */}
      <h1 ref={headingRef} tabIndex={-1} className="text-[23px]/[1.3] outline-none">
        <b className="font-extrabold">{village}</b>{' '}
        <span className="text-[16px] font-extrabold text-soft">{spot}</span>
      </h1>
      {/* 마을을 바꾸면 소개를 읽어 주도록 늘 렌더한다 */}
      <p aria-live="polite">{`${adjective} 고양이들이 살아요`}</p>
      {children}
    </div>
  );
}
