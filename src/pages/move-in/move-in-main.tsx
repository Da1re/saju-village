import { FormProvider } from 'react-hook-form';
import { MoveInContainer } from './components';
import { useMoveInForm } from './hooks';
import { MoveInStoreProvider } from './store';

export function MoveInMain() {
  const form = useMoveInForm();

  return (
    <FormProvider {...form}>
      <MoveInStoreProvider>
        <MoveInContainer />
      </MoveInStoreProvider>
    </FormProvider>
  );
}
