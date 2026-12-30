import { describe, expect, it } from 'vitest';
import { getRovingSpot } from './get-roving-spot';

// TYPE_CODES 는 INFJ 로 시작해 ESFP 로 끝나고, INFJ 다음은 INFP
describe('getRovingSpot', () => {
  it('오른쪽·아래는 다음 마을', () => {
    expect(getRovingSpot('INFJ', 'ArrowRight')).toBe('INFP');
    expect(getRovingSpot('INFJ', 'ArrowDown')).toBe('INFP');
  });

  it('왼쪽·위는 이전 마을', () => {
    expect(getRovingSpot('INFP', 'ArrowLeft')).toBe('INFJ');
    expect(getRovingSpot('INFP', 'ArrowUp')).toBe('INFJ');
  });

  it('끝에서는 반대쪽 끝으로 돈다', () => {
    expect(getRovingSpot('ESFP', 'ArrowRight')).toBe('INFJ');
    expect(getRovingSpot('INFJ', 'ArrowLeft')).toBe('ESFP');
  });

  it('Home·End 는 처음·끝 마을', () => {
    expect(getRovingSpot('ISTJ', 'Home')).toBe('INFJ');
    expect(getRovingSpot('ISTJ', 'End')).toBe('ESFP');
  });

  it('다른 키는 null', () => {
    expect(getRovingSpot('ISTJ', 'Enter')).toBeNull();
    expect(getRovingSpot('ISTJ', 'Tab')).toBeNull();
  });
});
