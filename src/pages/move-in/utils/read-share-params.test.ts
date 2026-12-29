import { describe, expect, it } from 'vitest';
import { readShareParams } from './read-share-params';

describe('readShareParams', () => {
  it('주민 id 와 유형을 읽는다', () => {
    expect(readShareParams('?cat=gap&type=ENFP')).toEqual({ stem: 'gap', type: 'ENFP' });
  });

  it('대소문자와 앞뒤 공백은 고쳐 읽는다', () => {
    expect(readShareParams('?cat=GAP&type=enfp')).toEqual({ stem: 'gap', type: 'ENFP' });
    expect(readShareParams('?cat=gap&type=ENFP+')).toEqual({ stem: 'gap', type: 'ENFP' });
    expect(readShareParams('?cat=GAP%20')).toEqual({ stem: 'gap', type: null });
  });

  it('유형이 없거나 표에 없으면 유형 없음', () => {
    expect(readShareParams('?cat=gap&type=XXXX')).toEqual({ stem: 'gap', type: null });
    expect(readShareParams('?cat=gap')).toEqual({ stem: 'gap', type: null });
  });

  it('같은 키가 여럿이면 첫 값', () => {
    expect(readShareParams('?cat=gap&cat=eul')).toEqual({ stem: 'gap', type: null });
  });

  it('주민 id 가 없거나 표에 없으면 null', () => {
    expect(readShareParams('?type=ENFP')).toBeNull();
    expect(readShareParams('?cat=foo')).toBeNull();
    expect(readShareParams('?cat=')).toBeNull();
    expect(readShareParams('')).toBeNull();
  });
});
