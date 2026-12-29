import { describe, expect, it } from 'vitest';
import { getDayPillar } from './get-day-pillar';

// docs/product.md 3절 표의 날짜와, 갑진일 하루 전(계묘)으로 경계를 본다
describe('getDayPillar', () => {
  it.each([
    { birth: { year: 2024, month: 1, day: 1 }, pillar: '갑자' },
    { birth: { year: 2024, month: 2, day: 10 }, pillar: '갑진' },
    { birth: { year: 2024, month: 12, day: 31 }, pillar: '기사' },
    { birth: { year: 2024, month: 2, day: 9 }, pillar: '계묘' },
    { birth: { year: 2000, month: 1, day: 1 }, pillar: '무오' },
  ])('$birth.year-$birth.month-$birth.day 은 $pillar', ({ birth, pillar }) => {
    expect(getDayPillar(birth)).toBe(pillar);
  });
});
