import { CATS } from '../../constants';
import { useResident } from '../../hooks';
import { getTypeProfile } from '../../utils';

export function CardHeader() {
  const { stem, type } = useResident();

  return (
    <header className="flex items-baseline justify-between gap-2.5 px-1 pb-3 text-lg font-extrabold min-[800px]:col-span-full">
      <span>{`${getTypeProfile(type).village} 주민증`}</span>
      <span className="text-[15px] font-bold text-soft">{CATS[stem].stemLabel}</span>
    </header>
  );
}
