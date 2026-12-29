import type { ReactNode } from 'react';

interface CardActionButtonProps {
  onClick: () => void;
  children: ReactNode;
}

export function CardActionButton({ onClick, children }: CardActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-13 flex-1 rounded-[26px] border-3 border-line bg-cream font-extrabold hover:bg-white"
    >
      {children}
    </button>
  );
}
