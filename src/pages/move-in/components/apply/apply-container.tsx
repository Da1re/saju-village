import { useEffect, useRef } from 'react';
import { preload } from 'react-dom';
import { getSceneSrc } from '../../utils';
import { ApplyDateFields } from './apply-date-fields';
import { ApplyError } from './apply-error';
import { ApplyPeek } from './apply-peek';
import { ApplyTypePicker } from './apply-type-picker';
import { useApplySubmit } from './use-apply-submit';

export function ApplyContainer() {
  const submitApply = useApplySubmit();
  const headingRef = useRef<HTMLHeadingElement>(null);
  // 내리자마자 지도가 날아가서 신청서에서 미리 받는다. 택시의 마지막 단계와 같은 이유다
  preload(getSceneSrc('map'), { as: 'image' });

  // 토글로 들어오면 초점이 토글 버튼에 남아 있어 건드리지 않는다. "다시 하기"로 들어오면 주민증이 사라져 body 로 떨어지므로 제목으로 옮긴다
  useEffect(() => {
    const active = document.activeElement;
    if (active && active !== document.body) return;
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="grid min-h-dvh place-items-center px-4 pt-6 pb-9">
      <div className="w-[min(100%,440px)] pt-9">
        <ApplyPeek />
        {/* 앞에 그린 고양이들보다 위에 쌓여야 가운데 고양이만 카드 위로 올라오지 않는다 */}
        <form
          noValidate
          onSubmit={submitApply}
          className="relative rounded-board border-3 border-line bg-cream px-6 pt-6.5 pb-6 shadow-paper"
        >
          {/* 조작 요소가 아니라 초점을 받아도 테두리를 띄우지 않는다 */}
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-center text-[26px]/[1.25] font-extrabold outline-none"
          >
            사주 마을 입주 신청서
          </h1>
          <p className="mt-1 text-center text-[16px] text-soft">쓰고 나면 내 고양이가 정해져요</p>
          <ApplyDateFields />
          <ApplyTypePicker />
          <ApplyError />
          <button
            type="submit"
            className="mt-5 h-14 w-full rounded-[18px] border-3 border-line bg-red text-[19px] font-extrabold text-white hover:bg-red-dark active:translate-y-0.5"
          >
            신청서 내기
          </button>
          <small className="mt-3 block text-center text-[14px]/[1.55] text-soft">
            쓴 내용은 이 화면 밖으로 나가지 않아요.
          </small>
        </form>
      </div>
    </div>
  );
}
