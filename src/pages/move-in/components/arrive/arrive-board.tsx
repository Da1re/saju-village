import type { ReactNode } from 'react';

interface ArriveBoardProps {
  children: ReactNode;
}

export function ArriveBoard({ children }: ArriveBoardProps) {
  return (
    <div className="w-[min(100%,440px)] rounded-board border-3 border-line bg-cream px-5 pt-3 pb-4 text-center motion-safe:animate-board">
      {children}
    </div>
  );
}
