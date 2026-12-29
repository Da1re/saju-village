/** 기사님 대화 순서. 인덱스가 스토어의 stepIndex 이고, q0~q3 은 성격유형 네 글자 자리와 순서가 같다 */
export const RIDE_STEPS = ['greet', 'year', 'birthday', 'q0', 'q1', 'q2', 'q3', 'get-off'] as const;

export type RideStep = (typeof RIDE_STEPS)[number];
