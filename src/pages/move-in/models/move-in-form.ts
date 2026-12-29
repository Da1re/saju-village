/** 성격유형 네 글자. 고르기 전 자리는 빈 문자열이다 */
export type Letters = [string, string, string, string];

export type LetterIndex = 0 | 1 | 2 | 3;

/** 입력 칸 값을 숫자가 아니라 문자열로 두는 건 "02" 처럼 친 그대로 다시 보여 주기 위해서다 */
export interface MoveInFormValues {
  year: string;
  month: string;
  day: string;
  letters: Letters;
}

export const defaultMoveInFormValues: MoveInFormValues = {
  year: '',
  month: '',
  day: '',
  letters: ['', '', '', ''],
};
