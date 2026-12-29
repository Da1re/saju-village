import { useForm } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import { defaultMoveInFormValues } from '../models';
import type { MoveInFormValues } from '../models';

/** shouldUnregister 를 기본(false)으로 두어야 이전 단계로 돌아가 입력 칸이 사라져도 답이 남는다 */
export function useMoveInForm(): UseFormReturn<MoveInFormValues> {
  return useForm<MoveInFormValues>({ defaultValues: defaultMoveInFormValues });
}
