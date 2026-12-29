/** 천간 순서(갑·을·병…)대로 둔 주민 id. 배열 인덱스가 곧 천간 번호라 순서를 바꾸면 안 된다 */
export const STEM_IDS = [
  'gap',
  'eul',
  'byeong',
  'jeong',
  'mu',
  'gi',
  'gyeong',
  'sin',
  'im',
  'gye',
] as const;

export type StemId = (typeof STEM_IDS)[number];
