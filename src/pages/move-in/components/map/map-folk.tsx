import { useLayoutEffect, useRef } from 'react';
import { CATS, STEM_IDS } from '../../constants';
import { useMapStore } from '../../store';
import { getFirstPose, getPoseSrc } from '../../utils';
import { useMapWho } from './use-map-who';

export function MapFolk() {
  const spot = useMapStore((state) => state.spot);
  const pickWho = useMapStore((state) => state.pickWho);
  const who = useMapWho();
  const listRef = useRef<HTMLDivElement>(null);

  // 마을을 바꾸면 그 마을 고양이가 줄 밖에 있을 수 있어 그때만 가운데로 옮긴다. 이미 보이면 두어야 고양이를 누를 때 줄이 튀지 않는다.
  // 16곳 중 14곳이 같은 고양이(gap)라 고양이만 보면 마을을 바꿔도 안 돌아서 마을도 같이 본다.
  // 브라우저의 "요소가 보이게 스크롤" 기능은 지도 판과 창까지 같이 움직여서 쓰지 않고 줄만 옮긴다
  useLayoutEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!list || !button) return;

    const left = button.offsetLeft - list.scrollLeft;
    if (left >= 0 && left + button.offsetWidth <= list.clientWidth) return;

    list.scrollLeft = button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2;
  }, [spot, who]);

  return (
    <div
      ref={listRef}
      className="relative flex gap-2 overflow-x-auto pt-3 pb-2 scrollbar-none min-[900px]:flex-wrap"
    >
      {STEM_IDS.map((stem) => (
        <button
          key={stem}
          type="button"
          aria-label={CATS[stem].name}
          aria-pressed={stem === who}
          onClick={() => pickWho(stem)}
          style={{ background: CATS[stem].photo }}
          className="size-17 flex-none overflow-hidden rounded-[18px] border-[2.5px] border-folk-border aria-pressed:border-line min-[900px]:size-14"
        >
          {/* 이름은 버튼 이름표(aria-label)에 있어 alt 를 비운다. 그림은 고른 마을 유형의 첫 포즈다 */}
          <img
            src={getPoseSrc(stem, getFirstPose(stem, spot))}
            width={640}
            height={640}
            alt=""
            className="block size-full"
          />
        </button>
      ))}
    </div>
  );
}
