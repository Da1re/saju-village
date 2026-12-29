import type { CalendarDate } from '../models';

/** 생일은 사는 곳 달력으로 쓰므로 UTC 가 아니라 로컬 날짜를 오늘로 본다 */
export function getToday(now = new Date()): CalendarDate {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}
