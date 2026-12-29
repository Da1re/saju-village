import { getLineupSrc } from '../../utils';

/** 카드 위로 고개를 내민 장식이라 스크린리더에서 숨긴다. 가운데 고양이만 조금 올려 줄을 맞추지 않은 느낌을 낸다 */
export function ApplyPeek() {
  return (
    <div aria-hidden="true" className="-mb-[17%] flex justify-center px-[3%]">
      {(['byeong', 'gap', 'gye'] as const).map((stem, index) => (
        <img
          key={stem}
          src={getLineupSrc(stem)}
          width={400}
          height={480}
          alt=""
          className={`-mx-[1.4%] block h-auto w-[36%] ${index === 1 ? '-translate-y-[7%]' : ''}`}
        />
      ))}
    </div>
  );
}
