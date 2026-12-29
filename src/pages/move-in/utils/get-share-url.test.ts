import { describe, expect, it } from 'vitest';
import { getShareUrl } from './get-share-url';

describe('getShareUrl', () => {
  it('하위 경로는 두고 쿼리·해시는 주민 id 와 유형으로 바꾼다', () => {
    expect(getShareUrl('https://ex.com/sv/?x=1#h', 'gap', 'ENFP')).toBe(
      'https://ex.com/sv/?cat=gap&type=ENFP',
    );
  });

  it('유형이 없으면 type 을 뺀다', () => {
    expect(getShareUrl('https://ex.com/sv/?x=1#h', 'gap', null)).toBe('https://ex.com/sv/?cat=gap');
  });
});
