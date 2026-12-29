import type { CalendarDate } from '../models';

function isLeapYear(year: number) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getDaysInMonth(year: number, month: number) {
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[month - 1];
}

export function isExistingDate({ year, month, day }: CalendarDate) {
  const isInteger = [year, month, day].every(Number.isInteger);
  if (!isInteger || month < 1 || month > 12) return false;

  return day >= 1 && day <= getDaysInMonth(year, month);
}

/** 그레고리력 날짜의 율리우스일 번호. Date 를 거치지 않아야 시간대 때문에 하루 밀리지 않는다 */
export function toJulianDayNumber({ year, month, day }: CalendarDate) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;

  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}
