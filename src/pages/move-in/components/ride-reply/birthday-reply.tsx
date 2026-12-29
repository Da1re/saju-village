import { useRef } from 'react';
import { NumberField } from './number-field';
import { SubmitButton } from './submit-button';

export function BirthdayReply() {
  const dayRef = useRef<HTMLInputElement>(null);

  // 월을 두 자리 다 치면 일 칸으로 넘겨 탭 없이 이어 쓰게 한다
  const focusDay = () => dayRef.current?.focus();

  return (
    <>
      <div className="flex items-center justify-center gap-2.5 px-2.5 py-1.5 text-lg font-extrabold">
        <NumberField
          name="month"
          maxLength={2}
          placeholder="3"
          suffix="월"
          className="w-15.5"
          onFilled={focusDay}
        />
        <NumberField
          name="day"
          maxLength={2}
          placeholder="14"
          suffix="일이요"
          className="w-15.5"
          inputRef={dayRef}
        />
      </div>
      <SubmitButton>대답하기</SubmitButton>
    </>
  );
}
