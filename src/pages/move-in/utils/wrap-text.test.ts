import { describe, expect, it } from 'vitest';
import { wrapText } from './wrap-text';

// 글자 수를 넓이로 본다
function len(text: string): number {
  return text.length;
}

describe('wrapText', () => {
  it('빈 글은 줄이 없다', () => {
    expect(wrapText('', 10, len)).toEqual([]);
  });

  it('넓이 안이면 한 줄', () => {
    expect(wrapText('가나 다라', 10, len)).toEqual(['가나 다라']);
  });

  it('넘치면 낱말 단위로 다음 줄', () => {
    expect(wrapText('가나다 라마바 사아자', 7, len)).toEqual(['가나다 라마바', '사아자']);
  });

  it('넘치는 한 낱말은 그 낱말만 한 줄', () => {
    expect(wrapText('가나다라마바사아자차', 4, len)).toEqual(['가나다라마바사아자차']);
    expect(wrapText('가 나다라마바 사', 4, len)).toEqual(['가', '나다라마바', '사']);
  });

  it('앞뒤·연속 공백은 하나로 본다', () => {
    expect(wrapText('  가나   다라  ', 10, len)).toEqual(['가나 다라']);
  });

  it('줄 수 안이면 줄이지 않는다', () => {
    expect(wrapText('가나 다라 마바 사아', 5, len, 2)).toEqual(['가나 다라', '마바 사아']);
  });

  it('줄 수를 넘으면 마지막 줄 끝을 넓이 안에서 "…"로 줄인다', () => {
    expect(wrapText('가나 다라 마바 사아 자차', 5, len, 2)).toEqual(['가나 다라', '마바 사…']);
  });

  it('줄인 끝에 공백이 남으면 지우고 "…"를 붙인다', () => {
    expect(wrapText('가나 다 라마', 4, len, 1)).toEqual(['가나…']);
  });
});
