import { useFormContext, useFormState } from 'react-hook-form';
import type { MoveInFormValues } from '../../models';
import { getInstanceKey } from '../../utils';

/**
 * 오류 문단은 비어 있어도 늘 렌더해야 글자가 바뀔 때 role="alert" 가 읽힌다.
 * 같은 오류를 또 내면 글자가 그대로라 다시 읽히지 않아서, 안쪽 글자를 오류마다 새 key 로 다시 그린다
 */
export function ApplyError() {
  const { control } = useFormContext<MoveInFormValues>();
  const { errors } = useFormState({ control });
  const error = errors.root?.apply;

  return (
    <p id="apply-error" role="alert" className="mt-3.5 text-center text-red empty:mt-0">
      {error && <span key={getInstanceKey(error)}>{error.message}</span>}
    </p>
  );
}
