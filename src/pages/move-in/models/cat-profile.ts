export interface CatProfile {
  name: string;
  /** 주민증 머리에 쓰는 천간 표기. 예: 갑목 甲 */
  stemLabel: string;
  /** check·photo 는 주민마다 다른 데이터라 디자인 토큰으로 두지 않고 inline style 로만 넣는다 */
  check: string;
  photo: string;
  about: string;
}
