import type { ReactNode } from 'react';

interface ChipButtonProps {
  onClick: () => void;
  children: ReactNode;
  /** 자리 잡기(위치·바깥 여백·클릭 받기)만 덧붙인다. 모양까지 바꾸면 세 곳의 칩이 서로 달라진다 */
  className?: string;
}

export function ChipButton({ onClick, children, className = '' }: ChipButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-[22px] border-3 border-line bg-cream px-4 text-base font-extrabold text-line hover:bg-white ${className}`}
    >
      {children}
    </button>
  );
}
