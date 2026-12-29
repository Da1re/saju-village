import { useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import type { RefObject } from 'react';
import type { MoveInFormValues } from '../../models';
import { ApplyDateInput } from './apply-date-input';

export function ApplyDateFields() {
  const { getValues } = useFormContext<MoveInFormValues>();
  const monthRef = useRef<HTMLInputElement>(null);
  const dayRef = useRef<HTMLInputElement>(null);

  // 택시에서 이미 쓴 칸으로 넘기면 이어 친 숫자가 그 값을 덮어써서, 다음 칸이 비어 있을 때만 넘긴다
  const focusIfEmpty = (next: 'month' | 'day', ref: RefObject<HTMLInputElement | null>) => {
    if (getValues(next)) return;
    ref.current?.focus();
  };

  return (
    <fieldset className="mt-5 min-w-0 border-t-[1.5px] border-dashed border-rule pt-4">
      {/* 띄운 legend 라야 점선이 제목 위로 지나간다. 바로 다음 칸은 띄움을 풀어 줄을 바꾼다 */}
      <legend className="float-left mb-2 w-full font-extrabold">
        태어난 날 <span className="text-[15px] font-bold text-soft">양력</span>
      </legend>
      <div className="clear-both grid grid-cols-[1.5fr_1fr_1fr] gap-3">
        <ApplyDateInput
          name="year"
          maxLength={4}
          placeholder="1998"
          suffix="년"
          onFilled={() => focusIfEmpty('month', monthRef)}
        />
        <ApplyDateInput
          name="month"
          maxLength={2}
          placeholder="3"
          suffix="월"
          inputRef={monthRef}
          onFilled={() => focusIfEmpty('day', dayRef)}
        />
        <ApplyDateInput name="day" maxLength={2} placeholder="14" suffix="일" inputRef={dayRef} />
      </div>
    </fieldset>
  );
}
