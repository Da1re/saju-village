import { describe, expect, it } from 'vitest';
import { CATS } from '../constants';
import { getMateStem } from './get-mate-stem';
import { getShareCardData } from './get-share-card-data';

describe('getShareCardData', () => {
  it('유형이 있으면 마을·수식어·대사와 이웃이 사는 마을을 담는다', () => {
    const data = getShareCardData('gap', 'ENFP', 'acorn');

    expect(data).toMatchObject({
      village: '풍선 마을',
      stemLabel: '갑목 甲',
      type: 'ENFP',
      adjective: '벌써 신이 난',
      name: '나무 고양이',
      line: '머리에 새가 살아. 방 뺄 생각은 없대, 쭈욱.',
      checkColor: CATS.gap.check,
      photoColor: CATS.gap.photo,
      poseSrc: '/img/gap/acorn.webp',
      notice: '재미로 보는 결과예요 · 사주 마을',
    });
    expect(data.mate).toEqual({
      adjective: '속으로 다 아는',
      name: '밭 고양이',
      home: '안개 숲 마을, INFJ',
      photoColor: CATS.gi.photo,
      poseSrc: '/img/gi/plant.webp',
    });
    expect(data.mate.home).toMatch(/마을, [EI][NS][FT][JP]$/);
  });

  it('유형이 없으면 사주 마을, 수식어 없음, 이웃 사는 곳은 천간 표기', () => {
    const data = getShareCardData('gap', null, 'acorn');

    expect(data).toMatchObject({ village: '사주 마을', type: null, adjective: '' });
    expect(data.mate.home).toBe(CATS[getMateStem('gap')].stemLabel);
  });

  it('대사가 없는 포즈면 빈 대사', () => {
    expect(getShareCardData('gap', 'ENFP', 'no-such-pose').line).toBe('');
  });

  it('생일 관련 값은 담지 않는다', () => {
    const data = getShareCardData('gap', 'ENFP', 'acorn');
    const keys = [...Object.keys(data), ...Object.keys(data.mate)];

    expect(keys.some((key) => /birth|year|month|day|pillar/i.test(key))).toBe(false);
  });
});
