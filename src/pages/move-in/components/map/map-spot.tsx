import type { TypeCode } from '../../constants';
import { useIsFriend } from '../../hooks';
import { useMapStore } from '../../store';
import { getLineupSrc, getTypeProfile } from '../../utils';
import type { SpotLodger } from '../../utils';
import { useSpotRoving } from './use-spot-roving';

interface LodgerTag {
  label: string;
  className: string;
  /** 꼬리표 글자를 읽히게 두면 이름과 붙어 "나노을 언덕 마을"로 읽혀서 꼬리표는 숨기고 이름 뒤에 따로 붙인다 */
  srText: string;
}

const LODGER_TAGS: Record<SpotLodger['role'] | 'friend', LodgerTag> = {
  mine: { label: '나', className: 'bg-sun', srText: ', 내 마을' },
  mate: { label: '단짝', className: 'bg-mate-tag', srText: ', 단짝 마을' },
  friend: { label: '친구', className: 'bg-sun', srText: ', 친구 마을' },
};

/** 친구 주민증으로 연 지도에서 주인공 고양이는 내가 아니라 친구라서 "나" 대신 "친구"를 붙인다 */
function getLodgerTag(lodger: SpotLodger | null, isFriend: boolean): LodgerTag | null {
  if (!lodger) return null;
  if (lodger.role === 'mine' && isFriend) return LODGER_TAGS.friend;

  return LODGER_TAGS[lodger.role];
}

/** 고른 이름표가 이웃 이름표에, 서 있는 고양이가 빈 마을 이름표에 가려지지 않게 겹침 순서를 고른다 */
function getSpotLayer(pressed: boolean, lodger: SpotLodger | null): string {
  if (pressed) return 'z-3';
  if (lodger) return 'z-2';

  return 'z-1';
}

interface MapSpotProps {
  type: TypeCode;
  lodger: SpotLodger | null;
}

export function MapSpot({ type, lodger }: MapSpotProps) {
  const pressed = useMapStore((state) => state.spot === type);
  const pickSpot = useMapStore((state) => state.pickSpot);
  const roving = useSpotRoving(type);
  const isFriend = useIsFriend();
  const { village, spot } = getTypeProfile(type);
  const [x, y] = spot;
  const tag = getLodgerTag(lodger, isFriend);
  const labelClass = pressed ? 'bg-line text-white' : 'bg-cream group-hover:bg-white';

  return (
    <button
      type="button"
      aria-pressed={pressed}
      data-spot={type}
      tabIndex={roving.tabIndex}
      onFocus={roving.onFocus}
      onKeyDown={roving.onKeyDown}
      onClick={() => pickSpot(type)}
      style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
      // 이름표가 작아 손가락으로 누르기 어려워 누르는 범위만 위아래·좌우로 넓힌다
      className={`group absolute -translate-1/2 after:absolute after:-inset-x-1 after:-inset-y-[9px] focus-visible:z-4 ${getSpotLayer(pressed, lodger)}`}
    >
      {lodger && (
        <img
          src={getLineupSrc(lodger.stem)}
          width={400}
          height={480}
          alt=""
          className="absolute bottom-[86%] left-1/2 -ml-[31px] w-[62px] max-w-none drop-shadow-outline"
        />
      )}
      {tag && (
        <i
          aria-hidden="true"
          className={`absolute bottom-[calc(86%+44px)] left-[calc(50%+22px)] rounded-[11px] border-[2.5px] border-line px-2 pt-px pb-0.5 text-[13px]/[normal] font-extrabold whitespace-nowrap not-italic ${tag.className}`}
        >
          {tag.label}
        </i>
      )}
      <b
        className={`block rounded-[13px] border-[2.5px] border-line px-2.5 pt-0.5 pb-[3px] text-[14px] font-extrabold whitespace-nowrap ${labelClass}`}
      >
        {village}
        {tag && <span className="sr-only">{tag.srText}</span>}
      </b>
    </button>
  );
}
