import type { ReactNode } from 'react';

interface ChoiceButtonProps {
  children: ReactNode;
  onClick: () => void;
}

export function ChoiceButton({ children, onClick }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative min-h-11.5 rounded-button py-1 pr-4 pl-8.5 text-left text-lg font-extrabold before:absolute before:top-1/2 before:left-3.25 before:-mt-1.5 before:border-6 before:border-l-9 before:border-transparent before:border-l-line before:opacity-25 hover:bg-bubble-hover hover:before:opacity-100 focus-visible:bg-bubble-hover focus-visible:before:opacity-100"
    >
      {children}
    </button>
  );
}
