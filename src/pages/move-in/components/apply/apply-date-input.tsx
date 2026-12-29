import { useController, useFormContext, useFormState } from 'react-hook-form';
import type { ChangeEvent, RefObject } from 'react';
import type { MoveInFormValues } from '../../models';
import { getErrorField, isAnswerError, toDigits } from '../../utils';

interface ApplyDateInputProps {
  name: 'year' | 'month' | 'day';
  maxLength: number;
  placeholder: string;
  suffix: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  onFilled?: () => void;
}

/**
 * register 는 name 속성을 달아야 동작해서 useController 로 잇는다.
 * name 을 달지 않고 자동완성을 끄는 건 생년월일이 브라우저 입력 기록이나 제출 URL 에 남지 않게 하려는 것이다
 */
export function ApplyDateInput({
  name,
  maxLength,
  placeholder,
  suffix,
  inputRef,
  onFilled,
}: ApplyDateInputProps) {
  const { control, clearErrors } = useFormContext<MoveInFormValues>();
  const { field } = useController({ control, name });
  const { errors } = useFormState({ control });
  const errorType = errors.root?.apply?.type;
  const hasError = Boolean(errors.root?.apply);
  // 해 오류면 해 칸만, 날짜 오류면 월·일 칸만 틀렸다고 알린다
  const target = name === 'year' ? 'year' : 'birthday';
  const invalid = isAnswerError(errorType) && getErrorField(errorType) === target;

  const setRefs = (element: HTMLInputElement | null) => {
    field.ref(element);
    if (inputRef) inputRef.current = element;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digits = toDigits(event.target.value, maxLength);
    // 꽉 찬 칸을 고쳐 칠 때 다음 칸으로 튀지 않게, 이번 입력으로 막 찼을 때만 넘긴다
    const justFilled = digits.length === maxLength && field.value.length < maxLength;
    field.onChange(digits);
    if (hasError) clearErrors('root.apply');
    if (justFilled) onFilled?.();
  };

  return (
    <label className="flex min-w-0 items-baseline gap-1.25">
      <input
        ref={setRefs}
        value={field.value}
        onChange={handleChange}
        onBlur={field.onBlur}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={invalid}
        aria-describedby={invalid ? 'apply-error' : undefined}
        className="h-11.5 w-full min-w-0 rounded-none border-b-2 border-ink bg-transparent p-0 text-center font-hand text-[28px]/[normal] font-bold text-pen placeholder:text-hint focus:border-pen focus:bg-pen/5 focus:outline-none"
      />
      {suffix}
    </label>
  );
}
