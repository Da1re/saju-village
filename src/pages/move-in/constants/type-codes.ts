import type { TypeProfile } from '../models';

/** 시안 지도(design/prototype/map.js SPOTS)의 지역 순서다. 지도 이름표를 이 순서로 그려야 Tab 이 지역별로 이어진다 */
export const TYPE_CODES = [
  'INFJ',
  'INFP',
  'ENFP',
  'ENFJ',
  'INTJ',
  'INTP',
  'ENTP',
  'ENTJ',
  'ISTJ',
  'ISFJ',
  'ESTJ',
  'ESFJ',
  'ISTP',
  'ISFP',
  'ESTP',
  'ESFP',
] as const;

export type TypeCode = (typeof TYPE_CODES)[number];

/** 유형이 없는 주민은 사는 마을이 없어 시안처럼 노을 언덕 마을에서 지도를 연다 */
export const FALLBACK_SPOT: TypeCode = 'INFP';

export type TypeLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

// 수식어는 cats.js TYPES, 마을은 ride.js VILLAGES, 자리는 map.js SPOTS 를 그대로 옮겼다
// 수식어·마을 이름은 아직 초안이다
export const TYPE_PROFILES: Record<TypeCode, TypeProfile> = {
  INFJ: { adjective: '속으로 다 아는', village: '안개 숲 마을', spot: [0.22, 0.37] },
  INFP: { adjective: '혼자 뭉클해진', village: '노을 언덕 마을', spot: [0.31, 0.25] },
  ENFP: { adjective: '벌써 신이 난', village: '풍선 마을', spot: [0.465, 0.385] },
  ENFJ: { adjective: '모두를 응원하는', village: '모닥불 마을', spot: [0.375, 0.5] },
  INTJ: { adjective: '계획이 다 있는', village: '별 보는 마을', spot: [0.617, 0.235] },
  INTP: { adjective: '왜인지 궁금한', village: '물음표 마을', spot: [0.765, 0.345] },
  ENTP: { adjective: '한마디 안 지는', village: '메아리 마을', spot: [0.625, 0.465] },
  ENTJ: { adjective: '대장 하고 싶은', village: '깃발 마을', spot: [0.82, 0.5] },
  ISTJ: { adjective: '약속 시간 칼같은', village: '시계탑 마을', spot: [0.188, 0.665] },
  ISFJ: { adjective: '말없이 챙겨 주는', village: '등불 켜는 마을', spot: [0.4, 0.655] },
  ESTJ: { adjective: '줄부터 세우는', village: '아침 종 마을', spot: [0.285, 0.8] },
  ESFJ: { adjective: '간식 나눠 주는', village: '빵 굽는 마을', spot: [0.42, 0.835] },
  ISTP: { adjective: '무심한 척하는', village: '뚝딱 마을', spot: [0.575, 0.745] },
  ISFP: { adjective: '이불 밖이 싫은', village: '낮잠 마을', spot: [0.7, 0.655] },
  ESTP: { adjective: '일단 뛰어드는', village: '파도 마을', spot: [0.79, 0.715] },
  ESFP: { adjective: '춤부터 추는', village: '축제 마을', spot: [0.845, 0.845] },
};

// 습관 문구는 아직 초안이다
/** 유형 네 글자를 한 글자씩 꺼내 읽어서 키는 string 으로 열고, 여덟 글자가 다 있는지는 satisfies 로 확인한다 */
export const HABITS: Record<string, string> = {
  E: '초인종이 울리면 제일 먼저 나가요',
  I: '초인종이 울리면 제일 먼저 숨어요',
  S: '밥그릇이 1cm만 옮겨져도 알아요',
  N: '벽을 보면서 딴 세상에 다녀와요',
  T: '쓰다듬기 전에 이유를 물어봐요',
  F: '한숨 소리가 나면 옆에 와서 앉아요',
  J: '낮잠 시간이 정해져 있어요',
  P: '산책하다 꼭 딴 길로 새요',
} satisfies Record<TypeLetter, string>;
