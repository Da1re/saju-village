/** 양력 날짜. `new Date('YYYY-MM-DD')` 는 UTC 로 읽혀 하루 밀릴 수 있어 연·월·일 숫자로만 다룬다 */
export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}
