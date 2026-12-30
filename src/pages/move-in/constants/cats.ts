// 시안 design/prototype/cats.js 를 그대로 옮겼다. 소개 문구는 초안이다
import type { CatProfile } from '../models';
import type { StemId } from './stem-ids';

export const CATS: Record<StemId, CatProfile> = {
  gap: {
    name: '나무 고양이',
    stemLabel: '갑목 甲',
    check: '#9ccc7c',
    photo: '#dff0f4',
    about: '곧게 자라는 큰 나무의 날에 태어났어요. 시작을 잘하고 고집이 조금 있어요.',
  },
  eul: {
    name: '꽃 고양이',
    stemLabel: '을목 乙',
    check: '#f3a7b8',
    photo: '#eef6e2',
    about: '바람에 휘어도 다시 감아 오르는 꽃덩굴의 날에 태어났어요. 부드러운데 끈질겨요.',
  },
  byeong: {
    name: '해 고양이',
    stemLabel: '병화 丙',
    check: '#f9cf5f',
    photo: '#fff3cf',
    about: '하늘에 하나뿐인 해의 날에 태어났어요. 숨기는 걸 잘 못 하고 금방 환해져요.',
  },
  jeong: {
    name: '촛불 고양이',
    stemLabel: '정화 丁',
    check: '#f2a274',
    photo: '#463a68',
    about: '방 하나를 밝히는 촛불의 날에 태어났어요. 조용한데 가까이 가면 따뜻해요.',
  },
  mu: {
    name: '산 고양이',
    stemLabel: '무토 戊',
    check: '#c2b29b',
    photo: '#e4edf1',
    about: '쉽게 안 움직이는 산의 날에 태어났어요. 느긋하고 입이 무거워요.',
  },
  gi: {
    name: '밭 고양이',
    stemLabel: '기토 己',
    check: '#dcb269',
    photo: '#fdf3d9',
    about: '뭐든 길러 내는 밭의 날에 태어났어요. 잘 챙기고 걱정이 조금 많아요.',
  },
  gyeong: {
    name: '무쇠 고양이',
    stemLabel: '경금 庚',
    check: '#a9b6cd',
    photo: '#eceff6',
    about: '단단한 무쇠의 날에 태어났어요. 정한 건 지키고 돌려 말하지 않아요.',
  },
  sin: {
    name: '보석 고양이',
    stemLabel: '신금 辛',
    check: '#c7a9e4',
    photo: '#f4ebfa',
    about: '곱게 다듬은 보석의 날에 태어났어요. 눈썰미가 좋고 취향이 확실해요.',
  },
  im: {
    name: '바다 고양이',
    stemLabel: '임수 壬',
    check: '#7fcfcf',
    photo: '#e0f5f4',
    about: '넓은 바다의 날에 태어났어요. 호기심이 많고 한곳에 오래 못 있어요.',
  },
  gye: {
    name: '이슬 고양이',
    stemLabel: '계수 癸',
    check: '#93c4ea',
    photo: '#e6f2fb',
    about: '새벽에 맺히는 이슬의 날에 태어났어요. 눈치가 빠르고 마음이 여려요.',
  },
};
