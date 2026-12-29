import { useFormContext } from 'react-hook-form';
import type { MoveInFormValues } from '../models';
import { useMoveInStore } from '../store';

export function useRestartRide() {
  const { reset: resetForm } = useFormContext<MoveInFormValues>();
  const resetStore = useMoveInStore((state) => state.reset);

  const restart = () => {
    resetForm();
    resetStore();
  };

  return restart;
}
