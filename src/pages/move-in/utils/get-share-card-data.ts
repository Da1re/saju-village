import { CATS, POSE_LINES } from '../constants';
import type { StemId, TypeCode } from '../constants';
import type { ShareCardData } from '../models';
import { getFirstPose } from './get-first-pose';
import { getMateStem } from './get-mate-stem';
import { getMateType } from './get-mate-type';
import { getPoseSrc } from './get-pose-src';
import { getTypeProfile } from './get-type-profile';

/** 생일을 받지 않는 인자만 두어 저장 이미지에 생일이 들어갈 길을 막는다. 이웃 값은 주민증 이웃 칸과 같은 규칙이다 */
export function getShareCardData(stem: StemId, type: TypeCode | null, pose: string): ShareCardData {
  const cat = CATS[stem];
  const { adjective, village } = getTypeProfile(type);
  const mateStem = getMateStem(stem);
  const mateType = getMateType(type);
  const mate = CATS[mateStem];
  const mateProfile = getTypeProfile(mateType);
  // 유형이 없으면 사는 마을도 없어서 주민증처럼 천간 표기를 대신 쓴다
  const home = mateType ? `${mateProfile.village}, ${mateType}` : mate.stemLabel;

  return {
    village,
    stemLabel: cat.stemLabel,
    type,
    adjective,
    name: cat.name,
    line: POSE_LINES[stem][pose] ?? '',
    checkColor: cat.check,
    photoColor: cat.photo,
    poseSrc: getPoseSrc(stem, pose),
    mate: {
      adjective: mateProfile.adjective,
      name: mate.name,
      home,
      photoColor: mate.photo,
      poseSrc: getPoseSrc(mateStem, getFirstPose(mateStem, mateType)),
    },
    notice: '재미로 보는 결과예요 · 사주 마을',
  };
}
