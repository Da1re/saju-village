import posesJson from '@design/characters/poses.json';
import type { PoseSet } from '../models';
import type { StemId } from './stem-ids';

/** 포즈 목록은 그림 쪽(make_webp.py 가 읽는 파일)이 원본이라 복사하지 않고 받는다. 주민이 빠지면 여기서 컴파일 오류가 난다 */
export const POSES: Record<StemId, PoseSet> = posesJson;
