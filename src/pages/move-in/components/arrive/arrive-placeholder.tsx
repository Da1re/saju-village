// 할 일 4(마을 도착·주민증·이웃) 전까지 결과 확인용 임시 화면이다. 생일·마을 이름·그림은 그때 붙인다
import { useEffect, useRef } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { useRestartRide } from '../../hooks';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import { toTypeCode } from '../../utils';

export function ArrivePlaceholder() {
  const stem = useMoveInStore((state) => state.stem);
  const { control } = useFormContext<MoveInFormValues>();
  const letters = useWatch({ control, name: 'letters' });
  const restart = useRestartRide();
  const headingRef = useRef<HTMLHeadingElement>(null);

  // 택시 화면이 통째로 사라져 초점이 body 로 떨어지므로 제목으로 옮겨 새 화면을 읽게 한다
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section className="mx-auto grid min-h-dvh w-[min(100%,440px)] place-items-center px-4 text-line">
      <div className="w-full rounded-[28px] border-3 border-line bg-cream px-5 pt-3 pb-4 text-center">
        <h1 ref={headingRef} tabIndex={-1} className="text-[28px]/[1.25] font-extrabold">
          마을에 도착했어요
        </h1>
        <dl className="mt-3 grid gap-1 text-lg">
          <div className="flex justify-center gap-2">
            <dt className="text-soft">주민</dt>
            <dd className="font-extrabold">{stem}</dd>
          </div>
          <div className="flex justify-center gap-2">
            <dt className="text-soft">성격유형</dt>
            <dd className="font-extrabold">{toTypeCode(letters)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-soft">
          재미로 보는 결과예요. 밤 11시 넘어 태어났다면 다음 날 생일로 보는 방식도 있어요.
        </p>
        <button
          type="button"
          onClick={restart}
          className="mt-3 h-12 w-full rounded-button border-3 border-line bg-red text-lg font-extrabold text-white hover:bg-red-dark active:translate-y-0.5"
        >
          다시 타기
        </button>
      </div>
    </section>
  );
}
