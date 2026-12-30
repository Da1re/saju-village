import { useFormContext, useFormState } from 'react-hook-form';
import type { MoveInFormValues } from '../../models';
import { getInstanceKey } from '../../utils';

interface RideDialogProps {
  line: string;
  shown: string;
  onSkip: () => void;
}

/**
 * 타이핑 중인 글자는 스크린리더에서 숨기고 전체 대사를 따로 둔다. 글자마다 읽히거나 반쪽 문장이 읽히지 않게 하려는 것이다.
 * 오류 문단은 비어 있어도 늘 렌더해야 글자가 바뀔 때 role="alert" 가 읽힌다.
 * 같은 오류를 또 내면 글자가 그대로라 다시 읽히지 않아서, 안쪽 글자를 오류마다 새 key 로 다시 그린다
 */
export function RideDialog({ line, shown, onSkip }: RideDialogProps) {
  const { control } = useFormContext<MoveInFormValues>();
  const { errors } = useFormState({ control });
  const error = errors.root?.ride;

  return (
    <div
      onClick={onSkip}
      className="relative order-2 min-h-42 cursor-pointer rounded-[30px] border-3 border-line bg-cream px-5.5 pt-8 pb-5"
    >
      <div className="absolute -top-5 left-4.5 rounded-[20px] border-3 border-line bg-sun px-4.5 pt-1 pb-1.25 text-base font-extrabold">
        기사님
      </div>
      <p id="ride-line" className="sr-only">
        {line}
      </p>
      <p aria-hidden="true" className="text-xl/[1.6] font-bold whitespace-pre-line">
        {shown}
      </p>
      <p id="ride-error" role="alert" className="mt-1 text-base font-bold text-error">
        {error && <span key={getInstanceKey(error)}>{error.message}</span>}
      </p>
    </div>
  );
}
