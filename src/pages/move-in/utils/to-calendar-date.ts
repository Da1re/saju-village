import type { CalendarDate, MoveInFormValues } from '../models';

export function toCalendarDate({
  year,
  month,
  day,
}: Pick<MoveInFormValues, 'year' | 'month' | 'day'>): CalendarDate {
  return { year: Number(year), month: Number(month), day: Number(day) };
}
