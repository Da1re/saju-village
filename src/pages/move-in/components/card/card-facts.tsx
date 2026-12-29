import type { ReactNode } from 'react';
import { CATS, HABITS } from '../../constants';
import { useResident } from '../../hooks';
import { formatBirth } from '../../utils';
import { useBirth } from './use-birth';

interface FactRowProps {
  label: string;
  children: ReactNode;
}

function FactRow({ label, children }: FactRowProps) {
  return (
    <div className="grid grid-cols-[84px_1fr] items-baseline border-t-[1.5px] border-dashed border-rule py-2">
      <dt className="text-[15px] text-soft">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function HabitRow() {
  const { type } = useResident();
  if (!type) return null;

  return (
    <FactRow label={type}>
      <ul>
        {Array.from(type).map((letter) => (
          <li key={letter}>{HABITS[letter]}</li>
        ))}
      </ul>
    </FactRow>
  );
}

function BirthRow() {
  const birth = useBirth();
  if (!birth) return null;

  return <FactRow label="태어난 날">{formatBirth(birth)}</FactRow>;
}

export function CardFacts() {
  const { stem } = useResident();

  return (
    <dl className="grid px-1 min-[800px]:[grid-area:3/2/5/3] min-[800px]:self-start">
      <BirthRow />
      <FactRow label="타고난 것">{CATS[stem].about}</FactRow>
      <HabitRow />
    </dl>
  );
}
