import { useEffect, useRef } from 'react';
import { CATS, POSE_LINES } from '../../constants';
import { useIsFriend, useResident } from '../../hooks';
import { getTypeProfile } from '../../utils';
import { useCardPose } from './use-card-pose';

export function CardName() {
  const { stem, type } = useResident();
  const { pose } = useCardPose();
  const isFriend = useIsFriend();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // 도착 화면이 통째로 사라져 초점이 body 로 떨어지므로 제목으로 옮긴다. 포즈를 바꿀 때 초점을 뺏지 않게 처음 한 번만 한다
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="px-1 pt-4.5 min-[800px]:[grid-area:2/2/3/3] min-[800px]:pt-0">
      {/* 조작 요소가 아니라 키보드로 들어와도 초점 테두리를 띄우지 않는다.
          제목에 바로 초점이 가서 위 안내 줄을 건너뛰므로 제목과 같이 읽히게 묶는다 */}
      <h1
        ref={headingRef}
        tabIndex={-1}
        aria-describedby={isFriend ? 'friend-note' : undefined}
        className="text-[28px]/[1.2] font-extrabold outline-none"
      >
        <span className="block pr-[92px] text-[18px] font-bold">
          {getTypeProfile(type).adjective}
        </span>{' '}
        {CATS[stem].name}
      </h1>
      {/* 포즈를 바꾸면 대사를 읽어 주도록 처음부터 비어 있어도 늘 렌더한다 */}
      <p aria-live="polite" className="mt-2 mb-3.5 min-h-[2.6em] font-hand text-[25px]/[1.3] text-pen">
        {POSE_LINES[stem][pose] ?? ''}
      </p>
    </div>
  );
}
