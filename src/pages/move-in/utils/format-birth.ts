import type { CalendarDate } from '../models';
import { getDayPillar } from './get-day-pillar';

export function formatBirth(birth: CalendarDate): string {
  return `${birth.year}년 ${birth.month}월 ${birth.day}일, ${getDayPillar(birth)}일`;
}
