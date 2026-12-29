import { useController, useFormContext, useFormState } from 'react-hook-form';
import type { ChangeEvent, RefObject } from 'react';
import type { MoveInFormValues } from '../../models';
import { toDigits } from '../../utils';

interface NumberFieldProps {
  name: 'year' | 'month' | 'day';
  maxLength: number;
  placeholder: string;
  suffix: string;
  className: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  onFilled?: () => void;
}

/**
 * type="number" 는 전각 숫자·붙여넣기를 다루기 어렵고 스크롤로 값이 바뀌어 텍스트 칸에 숫자만 남긴다.
 * 자동완성을 끄고 name 을 달지 않는 건 생년월일이 브라우저 입력 기록이나 제출 URL 에 남지 않게 하려는 것이다
 */
export function NumberField({
  name,
  maxLength,
  placeholder,
  suffix,
  className,
  inputRef,
  onFilled,
}: NumberFieldProps) {
  const { control, clearErrors } = useFormContext<MoveInFormValues>();
  const { field } = useController({ control, name });
  const { errors } = useFormState({ control });
  const hasError = Boolean(errors.root?.ride);

  const setRefs = (element: HTMLInputElement | null) => {
    field.ref(element);
    if (inputRef) inputRef.current = element;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digits = toDigits(event.target.value, maxLength);
    field.onChange(digits);
    if (hasError) clearErrors('root.ride');
    if (digits.length === maxLength) onFilled?.();
  };

  return (
    <label className="flex items-center gap-1.25">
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
        aria-invalid={hasError}
        aria-describedby={hasError ? 'ride-error' : undefined}
        className={`h-11.5 rounded-button border-3 border-line bg-white p-0 text-center text-[21px] font-extrabold text-line placeholder:text-hint ${className}`}
      />
      {suffix}
    </label>
  );
}
