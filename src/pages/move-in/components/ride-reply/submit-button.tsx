import type { ReactNode } from 'react';

interface SubmitButtonProps {
  children: ReactNode;
}

export function SubmitButton({ children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className="mt-1 h-12 w-full min-w-42.5 rounded-button border-3 border-line bg-red text-lg font-extrabold text-white hover:bg-red-dark active:translate-y-0.5"
    >
      {children}
    </button>
  );
}
