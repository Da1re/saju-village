import { FIRST_POSE, POSES } from '../constants';
import type { StemId, TypeCode } from '../constants';
import type { PoseSet } from '../models';

/** 그림 쪽에서 포즈를 지우거나 이름을 바꿔도 깨진 그림 대신 대표 포즈가 나오게 한다 */
export function pickKnownPose(poseSet: PoseSet, pose: string | undefined): string {
  if (pose && poseSet.poses.some((item) => item.file === pose)) return pose;

  return poseSet.main;
}

export function getFirstPose(stem: StemId, type: TypeCode | null): string {
  if (!type) return POSES[stem].main;

  const mood = `${type[0] === 'E' ? 'E' : 'I'}${type[2] === 'T' ? 'T' : 'F'}` as const;

  return pickKnownPose(POSES[stem], FIRST_POSE[stem][mood]);
}
