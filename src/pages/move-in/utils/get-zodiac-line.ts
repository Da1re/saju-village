import { WINTER_LINE, ZODIAC_LINES } from '../constants';
import type { CalendarDate } from '../models';

/** 띠는 음력 설과 입춘 사이에 해가 바뀌어서, 그 무렵(1월 1일~2월 20일) 생일은 띠를 말하지 않는다 */
export function getZodiacLine({ year, month, day }: CalendarDate) {
  const isWinter = month === 1 || (month === 2 && day <= 20);
  if (isWinter) return WINTER_LINE;

  return ZODIAC_LINES[(year - 4) % 12];
}
