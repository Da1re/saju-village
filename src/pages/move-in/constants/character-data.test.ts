import { describe, expect, it } from 'vitest';
import { FIRST_POSE } from './first-pose';
import { POSE_LINES } from './pose-lines';
import { POSES } from './poses';
import { STEM_IDS } from './stem-ids';
import type { StemId } from './stem-ids';
import { TYPE_CODES, TYPE_PROFILES } from './type-codes';

// 키만 쓰고 로더는 부르지 않는다. fs 없이 public 에 그림이 있는지 본다
const WEBPS = new Set(Object.keys(import.meta.glob('/public/img/*/*.webp')));

function files(stem: StemId) {
  return POSES[stem].poses.map((pose) => pose.file);
}

// 주민마다 포즈 목록을 펼쳐 한 줄씩 확인해야 실패한 주민·포즈가 테스트 이름에 바로 보인다
function posePairs(listOf: (stem: StemId) => string[]) {
  return STEM_IDS.flatMap((stem) => listOf(stem).map((file) => ({ stem, file })));
}

describe('주민 데이터', () => {
  it('주민 10명이 모두 있다', () => {
    expect(Object.keys(POSES).sort()).toEqual([...STEM_IDS].sort());
  });

  it.each(STEM_IDS)('%s 의 main 이 자기 목록 안에 있다', (stem) => {
    expect(files(stem)).toContain(POSES[stem].main);
  });

  it.each(posePairs(files))('$stem/$file 에 대사와 webp 가 있다', ({ stem, file }) => {
    expect(POSE_LINES[stem][file]).toBeTruthy();
    expect(WEBPS.has(`/public/img/${stem}/${file}.webp`)).toBe(true);
  });

  it.each(STEM_IDS)('%s 의 기본 자세 webp 가 있다', (stem) => {
    expect(WEBPS.has(`/public/img/lineup/${stem}.webp`)).toBe(true);
  });

  it.each(posePairs((stem) => Object.keys(POSE_LINES[stem])))(
    '대사표의 $stem/$file 이 목록에 있다',
    ({ stem, file }) => {
      expect(files(stem)).toContain(file);
    },
  );

  it.each(posePairs((stem) => Object.values(FIRST_POSE[stem])))(
    '첫 포즈표의 $stem/$file 이 목록에 있다',
    ({ stem, file }) => {
      expect(files(stem)).toContain(file);
    },
  );

  it('성격유형은 16개다', () => {
    expect(TYPE_CODES).toHaveLength(16);
  });

  it.each(TYPE_CODES)('%s 에 마을·수식어·자리가 있다', (code) => {
    const { adjective, village, spot } = TYPE_PROFILES[code];

    expect(adjective).toBeTruthy();
    expect(village).toBeTruthy();
    expect(spot.every((value) => value >= 0 && value <= 1)).toBe(true);
  });
});
