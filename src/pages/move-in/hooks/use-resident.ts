import { useFormContext, useWatch } from 'react-hook-form';
import type { MoveInFormValues, Resident } from '../models';
import { useMoveInStore } from '../store';
import { getTypeCode, toCalendarDate } from '../utils';

/**
 * 도착·주민증 컴포넌트가 각자 불러 쓴다. 위에서 받아 내려보내지 않기 위해서다.
 * 두 화면은 내린 뒤(stem 이 정해진 뒤)에만 그려지므로 stem 이 없으면 흐름이 틀린 것이라 조용히 넘기지 않는다
 */
export function useResident(): Resident {
  const { control } = useFormContext<MoveInFormValues>();
  const [year, month, day, letters] = useWatch({
    control,
    name: ['year', 'month', 'day', 'letters'],
  });
  const stem = useMoveInStore((state) => state.stem);
  if (!stem) throw new Error('주민이 정해지기 전에 useResident 를 불렀습니다.');

  return { stem, type: getTypeCode(letters), birth: toCalendarDate({ year, month, day }) };
}
