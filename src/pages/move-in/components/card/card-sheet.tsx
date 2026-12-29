import type { ReactNode } from 'react';

interface CardSheetProps {
  children: ReactNode;
}

/** 800px 이상 두 칸 배치는 머리·사진·이름·정보·이웃·고지가 grid 직계 자식이어야 해서 감싸지 않고 children 으로 받는다 */
export function CardSheet({ children }: CardSheetProps) {
  return (
    <article className="relative rounded-board border-3 border-line bg-cream p-5 shadow-paper motion-safe:animate-up min-[800px]:grid min-[800px]:grid-cols-[400px_1fr] min-[800px]:grid-rows-[auto_auto_auto_1fr_auto] min-[800px]:gap-x-9 min-[800px]:p-7">
      {children}
    </article>
  );
}
