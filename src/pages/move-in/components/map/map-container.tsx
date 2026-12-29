import { FALLBACK_SPOT } from '../../constants';
import { useResident } from '../../hooks';
import { MapStoreProvider, useMoveInStore } from '../../store';
import { MapFolk } from './map-folk';
import { MapFolkLine } from './map-folk-line';
import { MapInfo } from './map-info';
import { MapSheet } from './map-sheet';

export function MapContainer() {
  const { type } = useResident();
  const showCard = useMoveInStore((state) => state.showCard);

  return (
    <MapStoreProvider initialState={{ spot: type ?? FALLBACK_SPOT }}>
      <div className="flex h-[max(100dvh,600px)] flex-col bg-sea text-line min-[900px]:flex-row">
        <button
          type="button"
          onClick={showCard}
          className="fixed top-3.5 left-3.5 z-6 min-h-11 rounded-[22px] border-3 border-line bg-cream px-4 text-base font-extrabold text-line hover:bg-white"
        >
          주민증 보기
        </button>
        <MapSheet />
        <MapInfo>
          <MapFolk />
          <MapFolkLine />
        </MapInfo>
      </div>
    </MapStoreProvider>
  );
}
