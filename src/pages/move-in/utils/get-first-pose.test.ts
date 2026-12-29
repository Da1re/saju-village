import { describe, expect, it } from 'vitest';
import { POSES, STEM_IDS } from '../constants';
import type { PoseSet } from '../models';
import { getFirstPose, pickKnownPose } from './get-first-pose';
import { getMateStem } from './get-mate-stem';
import { getMateType } from './get-mate-type';

describe('getFirstPose', () => {
  it.each(STEM_IDS)('%s 의 네 칸 모두 자기 포즈 목록에 있다', (stem) => {
    // EF·ET·IF·IT 네 칸을 하나씩 대표하는 유형
    const firstPoses = (['ENFJ', 'ENTJ', 'INFJ', 'INTJ'] as const).map((type) =>
      getFirstPose(stem, type),
    );

    expect(POSES[stem].poses.map((pose) => pose.file)).toEqual(expect.arrayContaining(firstPoses));
  });

  it('유형의 첫째·셋째 글자로 고른다', () => {
    expect(getFirstPose('gap', 'ENFP')).toBe('hug');
  });

  it('유형이 없으면 main', () => {
    expect(getFirstPose('gap', null)).toBe(POSES.gap.main);
  });

  it('이웃 사진은 이웃 고양이 + 이웃 유형의 첫 포즈', () => {
    expect(getFirstPose(getMateStem('gap'), getMateType('ENFP'))).toBe('plant');
  });
});

// 그림 쪽 포즈는 늘거나 바뀔 수 있어 poses.json 대신 고정된 목록으로 확인한다
const POSE_SET: PoseSet = {
  main: 'b',
  poses: [
    { file: 'a', label: '가' },
    { file: 'b', label: '나' },
  ],
};

describe('pickKnownPose', () => {
  it('목록에 없는 포즈는 main', () => {
    expect(pickKnownPose(POSE_SET, 'nope')).toBe('b');
    expect(pickKnownPose(POSE_SET, undefined)).toBe('b');
  });

  it('목록에 있으면 그대로', () => {
    expect(pickKnownPose(POSE_SET, 'a')).toBe('a');
  });
});
