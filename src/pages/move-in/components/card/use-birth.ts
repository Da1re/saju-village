import { useFormContext, useWatch } from 'react-hook-form';
import { useIsFriend } from '../../hooks';
import type { CalendarDate, MoveInFormValues } from '../../models';
import { toCalendarDate } from '../../utils';

/** 태어난 날 줄만 쓴다. 친구 생일은 링크에 담지 않아서 친구 주민증이면 null 이다 */
export function useBirth(): CalendarDate | null {
  const { control } = useFormContext<MoveInFormValues>();
  const [year, month, day] = useWatch({ control, name: ['year', 'month', 'day'] });
  const isFriend = useIsFriend();
  if (isFriend) return null;

  return toCalendarDate({ year, month, day });
}
