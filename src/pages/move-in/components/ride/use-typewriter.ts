import { useEffect, useState } from 'react';
import { useReducedMotion } from './use-reduced-motion';

/**
 * 진행도를 어떤 대사의 몇 글자인지로 저장해 두고, 대사가 바뀌면 렌더 때 0 으로 파생한다.
 * effect 안에서 진행도를 동기로 되돌리면 한 번 더 렌더되고 React Compiler 규칙에도 걸린다
 */
export function useTypewriter(text: string) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState({ text: '', count: 0 });
  // 이모지처럼 두 칸짜리 글자가 반쪽으로 잘리지 않게 코드 포인트 단위로 센다
  const chars = Array.from(text);
  const count = progress.text === text ? progress.count : 0;
  const done = reducedMotion || count >= chars.length;

  useEffect(() => {
    if (done) return;

    const timer = setInterval(() => {
      setProgress((prev) => ({ text, count: (prev.text === text ? prev.count : 0) + 1 }));
    }, 36);

    return () => clearInterval(timer);
  }, [text, done]);

  const skip = () => setProgress({ text, count: chars.length });

  const shown = done ? text : chars.slice(0, count).join('');
  // 첫 글자가 나오기 전과 다 말한 뒤에는 입을 닫는다. 4글자마다 여닫아 말하는 것처럼 보이게 한다
  const mouthOpen = !done && count > 0 && count % 8 < 4;

  return { shown, mouthOpen, skip };
}
