import { useEffect, useRef } from 'react';
import { CATS, POSES } from '../../constants';
import { useResident } from '../../hooks';
import { useMoveInStore } from '../../store';
import { getFirstPose, getMateStem, getMateType, getPoseSrc, getTypeProfile } from '../../utils';
import { ArriveBoard } from './arrive-board';
import { ArriveZoom } from './arrive-zoom';

export function ArriveContainer() {
  const { stem, type } = useResident();
  const showCard = useMoveInStore((state) => state.showCard);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { adjective, village } = getTypeProfile(type);

  // 택시 화면이 통째로 사라져 초점이 body 로 떨어지므로 제목으로 옮겨 새 화면을 읽게 한다
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);

  // 주민증에서 포즈를 넘길 때와 이웃 사진이 늦게 뜨지 않게 지도가 날아가는 동안 받아 둔다.
  // preload() 로 걸면 끝내 안 넘긴 포즈마다 "preloaded but not used" 경고가 날 수 있어 캐시만 채운다
  useEffect(() => {
    const mateStem = getMateStem(stem);
    const srcs = POSES[stem].poses.map((pose) => getPoseSrc(stem, pose.file));
    srcs.push(getPoseSrc(mateStem, getFirstPose(mateStem, getMateType(type))));
    srcs.forEach((src) => {
      new Image().src = src;
    });
  }, [stem, type]);

  return (
    <div className="relative h-[max(100dvh,620px)] overflow-hidden text-line">
      <ArriveZoom />
      <div className="absolute inset-0 flex flex-col items-center justify-between gap-2 px-3.5 pt-5.5 pb-4.5">
        <ArriveBoard>
          <p className="text-lg font-extrabold">짜잔!</p>
          {/* 키보드로 내리면 투명 간판 위에 초점 테두리가 떠서 버그처럼 보인다. 조작 요소가 아니라 숨긴다 */}
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-[clamp(28px,8dvw,36px)]/[1.25] font-extrabold outline-none"
          >
            {/* 마을 이름이 "마을" 앞에서 줄바꿈되지 않게 한다 */}
            {village.replaceAll(' ', '\u00a0')}
          </h1>
        </ArriveBoard>
        <div className="mt-auto w-[min(76dvw,44dvh,380px)] min-w-[220px] motion-safe:animate-hello">
          {/* 옆 간판에 이름이 있어 alt 를 비운다 */}
          <img
            src={getPoseSrc(stem, getFirstPose(stem, type))}
            width={640}
            height={640}
            alt=""
            className="block h-auto w-full drop-shadow-sticker"
          />
        </div>
        <ArriveBoard>
          <p className="text-lg font-extrabold">
            {`${adjective} ${CATS[stem].name}가 마중 나왔어요`.trim()}
          </p>
          <button
            type="button"
            onClick={showCard}
            className="mt-2.5 h-14 w-full rounded-[18px] border-3 border-line bg-red text-[19px] font-extrabold text-white hover:bg-red-dark active:translate-y-0.5"
          >
            주민증 받기
          </button>
        </ArriveBoard>
      </div>
    </div>
  );
}
