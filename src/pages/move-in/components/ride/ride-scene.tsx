interface RideSceneProps {
  mouthOpen: boolean;
}

export function RideScene({ mouthOpen }: RideSceneProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 left-[44%] aspect-[9/16] h-full -translate-x-[44%]"
    >
      <div className="absolute top-[16.5%] left-0 flex h-[36%] motion-safe:animate-road">
        {/* 가운데 장만 뒤집어야 이어 붙인 풍경의 이음매가 맞는다 */}
        {['', '-scale-x-100', ''].map((flip, index) => (
          <img
            key={index}
            src="/img/scene/outside.webp"
            width={1680}
            height={720}
            alt=""
            className={`-mr-px block h-full w-auto max-w-none ${flip}`}
          />
        ))}
      </div>
      {/* 입은 택시와 같이 덜컹여야 해서 택시 요소 안에 겹친다 */}
      <div className="absolute inset-0 motion-safe:animate-bump">
        <img
          src="/img/scene/taxi.webp"
          width={1080}
          height={1920}
          alt=""
          className="absolute inset-0 block h-full w-full"
        />
        <img
          src="/img/scene/talk.webp"
          width={257}
          height={229}
          alt=""
          className={`absolute top-[31.62%] left-[31.08%] h-[11.9%] w-[23.81%] ${mouthOpen ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    </div>
  );
}
