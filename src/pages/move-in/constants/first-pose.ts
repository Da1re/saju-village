import type { StemId } from './stem-ids';

/** 성격유형 첫 글자(E·I)와 셋째 글자(T·F) */
export type MoodKey = 'EF' | 'ET' | 'IF' | 'IT';

/**
 * 시안 cats.js 의 mood 는 포즈 순번이라 그림 목록 순서가 바뀌면 다른 그림을 가리킨다.
 * 그래서 같은 그림을 포즈 이름으로 옮겨 적었다
 */
export const FIRST_POSE: Record<StemId, Record<MoodKey, string>> = {
  gap: { EF: 'hug', ET: 'stretch', IF: 'acorn', IT: 'read' },
  eul: { EF: 'dance', ET: 'walk', IF: 'shy', IT: 'water' },
  byeong: { EF: 'heart', ET: 'run', IF: 'nap', IT: 'sunglasses' },
  jeong: { EF: 'lantern', ET: 'curious', IF: 'blanket', IT: 'candle' },
  mu: { EF: 'stone-heart', ET: 'hike', IF: 'rock', IT: 'balance' },
  gi: { EF: 'pumpkin', ET: 'fighting', IF: 'plant', IT: 'sweet-potato' },
  gyeong: { EF: 'happy', ET: 'knight', IF: 'bell', IT: 'grumpy' },
  sin: { EF: 'wink', ET: 'gem', IF: 'float', IT: 'mirror' },
  im: { EF: 'surf', ET: 'swim', IF: 'shell', IT: 'lounge' },
  gye: { EF: 'happy', ET: 'wave', IF: 'shy', IT: 'grumpy' },
};
