import { useEffect, useRef, useState } from 'react';

export interface Toast {
  /** 같은 문구가 이어서 와도 다시 읽히게 알릴 때마다 바꾸는 key */
  id: number;
  text: string;
}

export function useToast(): { toast: Toast | null; notify: (text: string) => void } {
  const [toast, setToast] = useState<Toast | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  // 토스트가 떠 있는 채로 화면을 떠나면 없는 컴포넌트에 setState 하지 않게 타이머를 정리한다
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const notify = (text: string) => {
    // 앞 토스트 타이머가 새 토스트를 일찍 지우지 않게 다시 잰다
    window.clearTimeout(timerRef.current);
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, text }));
    timerRef.current = window.setTimeout(() => setToast(null), 2500);
  };

  return { toast, notify };
}
