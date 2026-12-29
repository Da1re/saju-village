import { GREET_CHOICES } from '../../constants';
import { useMoveInStore } from '../../store';
import { ChoiceButton } from './choice-button';

export function GreetReply() {
  const goNext = useMoveInStore((state) => state.goNext);

  return (
    <>
      {GREET_CHOICES.map((label) => (
        <ChoiceButton key={label} onClick={goNext}>
          {label}
        </ChoiceButton>
      ))}
    </>
  );
}
