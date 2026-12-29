import type { PoseSet } from '../models';

/**
 * 시안은 cats.js 순서로 돌지만 포즈 목록의 원본은 그림 쪽 poses.json 이라 그 순서를 따른다.
 * 모르는 포즈는 findIndex 가 -1 이라 자연히 처음으로 간다
 */
export function getNextPose(poseSet: PoseSet, current: string): string {
  const index = poseSet.poses.findIndex((pose) => pose.file === current);

  return poseSet.poses[(index + 1) % poseSet.poses.length].file;
}
