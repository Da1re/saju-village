import { useState } from 'react';
import { CATS } from '../../constants';
import { useResident } from '../../hooks';
import { getPoseSrc } from '../../utils';
import { useCardPose } from './use-card-pose';

export function CardPhoto() {
  const { stem } = useResident();
  const { pose, showNext } = useCardPose();
  // 지도에 다녀와 다시 마운트될 때는 포즈를 넘긴 게 아니라서 흔들지 않는다. 렌더 중 ref 읽기는 react-hooks 규칙에 걸려 state 로 기억한다.
  // 한 바퀴 돌아 처음 포즈로 와도 흔들어야 해서 "한 번이라도 넘겼는지"를 따로 둔다
  const [mountPose] = useState(pose);
  const [turned, setTurned] = useState(false);
  if (!turned && pose !== mountPose) setTurned(true);
  const swapClass = turned || pose !== mountPose ? 'motion-safe:animate-swap' : '';

  return (
    <div className="relative min-[800px]:[grid-area:2/1/4/2] min-[800px]:self-start">
      <button
        type="button"
        aria-label="다음 포즈 보기"
        onClick={showNext}
        style={{ background: CATS[stem].photo }}
        className="block aspect-square w-full overflow-hidden rounded-[20px] border-3 border-line"
      >
        {/* key 를 img 에만 걸어야 포즈가 바뀔 때 흔들기만 다시 돌고 버튼 초점은 남는다. 이름은 옆 제목에 있어 alt 를 비운다 */}
        <img
          key={pose}
          src={getPoseSrc(stem, pose)}
          width={640}
          height={640}
          alt=""
          className={`block size-full origin-[50%_95%] ${swapClass}`}
        />
      </button>
      {/* rotate 유틸은 회전을 별도 속성으로 합성해서 keyframes 와 겹친다. 기울기를 임의 속성 하나로 둔다 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-1.5 -bottom-6.5 grid size-23 place-content-center rounded-full border-3 border-red bg-paper text-center text-lg/[1.2] font-bold text-red outline-[1.5px] -outline-offset-8 outline-red [transform:rotate(-14deg)] motion-safe:animate-stamp"
      >
        입주
        <br />
        확인
      </div>
    </div>
  );
}
