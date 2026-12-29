import { useFormContext, useWatch } from 'react-hook-form';
import type { LetterIndex, MoveInFormValues } from '../../models';
import { toggleLetter } from '../../utils';

interface ApplyLetterPairProps {
  index: LetterIndex;
  label: string;
  letters: readonly [string, string];
}

/** 누른 뒤 초점은 따로 옮기지 않는다. 같은 버튼 요소가 그대로 남아 있다 */
export function ApplyLetterPair({ index, label, letters }: ApplyLetterPairProps) {
  const { control, setValue, clearErrors } = useFormContext<MoveInFormValues>();
  const current = useWatch({ control, name: `letters.${index}` });

  const pick = (letter: string) => {
    setValue(`letters.${index}`, toggleLetter(current, letter));
    clearErrors('root.apply');
  };

  return (
    <div role="group" aria-label={label} className="flex justify-center rounded-button bg-pair">
      {letters.map((letter) => (
        <button
          key={letter}
          type="button"
          lang="en"
          aria-pressed={current === letter}
          onClick={() => pick(letter)}
          className="relative h-13 flex-1 text-xl font-extrabold text-soft after:absolute after:top-1/2 after:left-1/2 after:-m-4.5 after:size-9 after:-rotate-9 after:rounded-[48%_52%_46%_54%/54%_47%_53%_46%] after:border-3 after:border-transparent aria-pressed:text-ink aria-pressed:after:border-pen"
        >
          {letter}
        </button>
      ))}
    </div>
  );
}
