import { useFormContext, useWatch } from 'react-hook-form';
import { RIDE_STEPS } from '../../constants';
import type { MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import { getRideLine } from '../../utils';

export function useRideLine() {
  const stepIndex = useMoveInStore((state) => state.stepIndex);
  const { control } = useFormContext<MoveInFormValues>();
  const [year, month, day, letters] = useWatch({
    control,
    name: ['year', 'month', 'day', 'letters'],
  });

  return getRideLine(RIDE_STEPS[stepIndex], { year, month, day, letters });
}
