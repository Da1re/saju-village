import { useFormContext } from 'react-hook-form';
import { QUESTIONS, RIDE_STEPS } from '../../constants';
import type { LetterIndex, MoveInFormValues } from '../../models';
import { useMoveInStore } from '../../store';
import { ChoiceButton } from './choice-button';

export function QuestionReply() {
  const stepIndex = useMoveInStore((state) => state.stepIndex);
  const goNext = useMoveInStore((state) => state.goNext);
  const { setValue } = useFormContext<MoveInFormValues>();
  // q0~q3 단계 순서가 성격유형 네 글자 자리 순서와 같다
  const index = (stepIndex - RIDE_STEPS.indexOf('q0')) as LetterIndex;

  const pick = (letter: string) => {
    setValue(`letters.${index}`, letter);
    goNext();
  };

  return (
    <>
      {QUESTIONS[index].choices.map((choice) => (
        <ChoiceButton key={choice.letter} onClick={() => pick(choice.letter)}>
          {choice.label}
        </ChoiceButton>
      ))}
    </>
  );
}
