import { CATS } from '../../constants';
import { useResident } from '../../hooks';
import {
  getBondLine,
  getFirstPose,
  getMateStem,
  getMateType,
  getPoseSrc,
  getTypeProfile,
} from '../../utils';

export function CardMate() {
  const { stem, type } = useResident();
  const mateStem = getMateStem(stem);
  const mateType = getMateType(type);
  const mate = CATS[mateStem];
  const { adjective, village } = getTypeProfile(mateType);
  // 유형이 없으면 사는 마을도 없어서 시안처럼 천간 표기를 대신 쓴다
  const home = mateType ? `${village}, ${mateType}` : mate.stemLabel;

  return (
    <section className="grid grid-cols-[104px_1fr] items-center gap-x-4 gap-y-1 border-t-[1.5px] border-dashed border-rule px-1 pt-3.5 pb-4 min-[800px]:[grid-area:4/1/6/2] min-[800px]:border-0 min-[800px]:px-0 min-[800px]:pt-5.5 min-[800px]:pb-0">
      <h2 className="col-span-full mb-1.5 text-lg font-extrabold">제일 잘 맞는 이웃</h2>
      {/* 이름이 바로 옆에 있어 alt 를 비운다 */}
      <img
        src={getPoseSrc(mateStem, getFirstPose(mateStem, mateType))}
        width={640}
        height={640}
        alt=""
        style={{ background: mate.photo }}
        className="block size-26 rounded-[18px] border-3 border-line"
      />
      <div>
        <span className="block text-base/[1.4]">{adjective}</span>
        <b className="block text-[21px]/[1.3] font-extrabold">{mate.name}</b>
        <span className="block text-base/[1.4]">{home}</span>
      </div>
      <p className="col-span-full mt-2">{getBondLine(mateStem, type)}</p>
    </section>
  );
}
