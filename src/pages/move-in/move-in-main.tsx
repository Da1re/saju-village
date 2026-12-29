import { FormProvider } from 'react-hook-form';
import { MoveInContainer } from './components';
import { useMoveInForm, useSharedStart } from './hooks';
import { MoveInStoreProvider } from './store';

export function MoveInMain() {
  const form = useMoveInForm();
  const start = useSharedStart();

  return (
    <FormProvider {...form}>
      <MoveInStoreProvider initialState={start}>
        <MoveInContainer />
      </MoveInStoreProvider>
    </FormProvider>
  );
}
