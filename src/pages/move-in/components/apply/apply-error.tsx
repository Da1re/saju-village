import { useFormContext, useFormState } from 'react-hook-form';
import type { MoveInFormValues } from '../../models';

/** 오류 문단은 비어 있어도 늘 렌더해야 글자가 바뀔 때 role="alert" 가 읽힌다 */
export function ApplyError() {
  const { control } = useFormContext<MoveInFormValues>();
  const { errors } = useFormState({ control });

  return (
    <p id="apply-error" role="alert" className="mt-3.5 text-center text-red empty:mt-0">
      {errors.root?.apply?.message}
    </p>
  );
}
