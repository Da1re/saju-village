import { describe, expect, it } from 'vitest';
import type { PoseSet } from '../models';
import { getNextPose } from './get-next-pose';

// 그림 쪽 포즈는 늘거나 순서가 바뀔 수 있어 poses.json 대신 고정된 목록으로 확인한다
const POSE_SET: PoseSet = {
  main: 'b',
  poses: [
    { file: 'a', label: '가' },
    { file: 'b', label: '나' },
    { file: 'c', label: '다' },
  ],
};

describe('getNextPose', () => {
  it('목록 순서대로 다음', () => {
    expect(getNextPose(POSE_SET, 'b')).toBe('c');
  });

  it('끝이면 처음', () => {
    expect(getNextPose(POSE_SET, 'c')).toBe('a');
  });

  it('모르는 포즈면 처음', () => {
    expect(getNextPose(POSE_SET, 'nope')).toBe('a');
  });
});
