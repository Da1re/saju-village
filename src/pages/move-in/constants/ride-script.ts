// 대사는 초안이라 design/prototype/ride.js·app.js 문구를 그대로 옮겨 두고 한곳에서 다듬는다.
// 질문은 우리가 지은 것이고 공식 성격유형 문항이 아니다

interface RideChoice {
  label: string;
  /** 고르면 성격유형 네 글자 중 이 자리에 들어가는 글자 */
  letter: string;
  /** 고른 뒤 다음 대사 첫 줄에 나오는 기사님 반응 */
  reaction: string;
}

interface RideQuestion {
  ask: string;
  choices: readonly [RideChoice, RideChoice];
}

export const GREET_LINE = '어서 타. 새 마을로 이사 가는 거지?';
export const YEAR_LINE = '반가워. 가는 동안 몇 개만 물어볼게.\n몇 년생이야?';
export const BIRTHDAY_LINE = '생일은 언제야?\n양력으로 말해 줘.';
export const WINTER_LINE = '한겨울에 태어났구나. 귤 좋아하겠네.';
export const ARRIVE_LINE = '자, 다 왔다. 저기 누가 마중 나왔는데?';

export const GREET_CHOICES = ['네, 맞아요!', '어… 그럴걸요?'] as const;

export const QUESTIONS: readonly RideQuestion[] = [
  {
    ask: '저 앞에서 모르는 고양이가 같이 타자는데, 어떻게 할래?',
    choices: [
      { label: '어디 가냐고 물어봐요', letter: 'E', reaction: '말동무 생겨서 좋네.' },
      {
        label: '조용히 창밖을 봐요',
        letter: 'I',
        reaction: '나도 조용한 게 좋아. 근데 궁금한 건 못 참지.',
      },
    ],
  },
  {
    ask: '저기 저 구름, 뭐 같아?',
    choices: [
      {
        label: '비 올 것 같은데요',
        letter: 'S',
        reaction: '눈썰미 좋네. 와이퍼 미리 닦아 둬야겠다.',
      },
      { label: '하품하는 고래요', letter: 'N', reaction: '듣고 보니 진짜 고래네.' },
    ],
  },
  {
    ask: '어제 탄 손님이 우산을 잃어버렸대. 뭐라고 해 주지?',
    choices: [
      { label: '분실물 센터를 알려 줘요', letter: 'T', reaction: '그게 제일 도움 되겠다.' },
      { label: '속상했겠다고 해 줘요', letter: 'F', reaction: '그래, 그 말이 먼저지.' },
    ],
  },
  {
    ask: '마을에 내리면 뭐부터 할 거야?',
    choices: [
      { label: '할 일을 적어 왔어요', letter: 'J', reaction: '든든하네.' },
      { label: '내려서 생각할래요', letter: 'P', reaction: '그게 여행이지.' },
    ],
  },
];

/** 쥐띠부터 순서대로. (태어난 해 - 4) % 12 가 인덱스다 */
export const ZODIAC_LINES = [
  '쥐띠? 그 마을엔 고양이밖에 없는데… 괜찮겠어?',
  '소띠구나. 밭 고양이가 좋아하겠다.',
  '호랑이띠네. 그 동네 고양이들 긴장하겠다.',
  '토끼띠구나. 어쩐지 귀가 밝더라.',
  '용띠야? 택시 말고 날아가도 됐겠는데.',
  '뱀띠구나. 볕 잘 드는 자리 알려 줄게.',
  '말띠네. 뛰어가는 게 더 빨랐겠다.',
  '양띠구나. 어쩐지 폭신해 보이더라.',
  '원숭이띠네. 손잡이에 매달리면 안 돼.',
  '닭띠구나. 오늘도 일찍 일어났겠네.',
  '개띠? 고양이 마을인데… 뭐, 친하게 지내.',
  '돼지띠구나. 마을 빵집은 꼭 가 봐.',
] as const;
