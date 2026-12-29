import { useEffect, useRef } from 'react';
import type { FormEvent, KeyboardEvent, MouseEvent } from 'react';
import { RIDE_STEPS } from '../../constants';
import { useMoveInStore } from '../../store';
import { REPLY_BY_STEP } from './reply-by-step';
import { useAnswerSubmit } from './use-answer-submit';

export function ReplyForm() {
  const stepIndex = useMoveInStore((state) => state.stepIndex);
  const moved = useMoveInStore((state) => state.moved);
  const submitAnswer = useAnswerSubmit();
  const formRef = useRef<HTMLFormElement>(null);
  const enteredAt = useRef(0);
  const Reply = REPLY_BY_STEP[RIDE_STEPS[stepIndex]];

  useEffect(() => {
    enteredAt.current = performance.now();
    // 처음 들어온 greet 에 초점을 주면 첫 대답이 이미 골라진 것처럼 보인다
    if (!moved) return;

    const target = formRef.current?.querySelector<HTMLElement>('input, button');
    // 텍스트 칸은 화면이 키보드 위로 올라와야 해서 스크롤을 막지 않는다
    const preventScroll = !(target instanceof HTMLInputElement);
    target?.focus({ preventScroll });
  }, [stepIndex, moved]);

  // 더블클릭·Enter 연타가 다음 단계 대답까지 눌러 버리지 않게 단계가 바뀐 직후 300ms 는 무시한다
  const isTooSoon = () => performance.now() - enteredAt.current < 300;

  const handleClickCapture = (event: MouseEvent<HTMLFormElement>) => {
    if (!isTooSoon()) return;
    event.preventDefault();
    event.stopPropagation();
  };

  // 키 반복은 300ms 가드가 끝난 뒤 시작해서, Enter 를 누르고 있으면 다음 질문들이 줄줄이 답해진다
  const handleKeyDownCapture = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.repeat && event.key === 'Enter') event.preventDefault();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (isTooSoon()) {
      event.preventDefault();
      return;
    }

    submitAnswer(event);
  };

  return (
    // 같은 그룹 안에서 초점이 옮겨지면 스크린리더가 바뀐 질문(그룹 이름)을 다시 읽지 않아서 단계마다 새로 만든다
    <form
      key={stepIndex}
      ref={formRef}
      noValidate
      role="group"
      aria-labelledby="ride-line"
      onClickCapture={handleClickCapture}
      onKeyDownCapture={handleKeyDownCapture}
      onSubmit={handleSubmit}
      className="relative z-1 order-1 mr-2 -mb-3 grid max-w-[84%] min-w-47.5 gap-0.5 self-end rounded-[22px] border-3 border-line bg-bubble p-2"
    >
      <Reply />
    </form>
  );
}
