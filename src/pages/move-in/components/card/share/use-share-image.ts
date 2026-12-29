import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { StemId, TypeCode } from '@/pages/move-in/constants';
import { useResident } from '@/pages/move-in/hooks';
import { getShareCardData } from '@/pages/move-in/utils';
import { useCardPose } from '../use-card-pose';
import { buildShareFile } from './build-share-file';
import { deliverShareFile } from './deliver-share-file';

interface ShareImageBuild {
  /** 주민·유형·포즈. 포즈를 바꾼 직후 저장해도 지금 포즈 그림이 나가게 이 값이 같을 때만 쓴다 */
  key: string;
  promise: Promise<File>;
  /** 다 만든 그림. 있으면 기다리지 않고 바로 건넨다 */
  file: File | null;
}

/** async 로 감싸야 데이터 만들기에서 바로 던져도 promise 실패로 와서 만들기 실패 토스트로 이어진다 */
function makeShareFile(stem: StemId, type: TypeCode | null, pose: string): () => Promise<File> {
  return async () => buildShareFile(getShareCardData(stem, type, pose), stem);
}

/** 같은 그림을 만드는 중이면 그 promise 를 함께 기다려 연타해도 한 장만 만든다 */
function getShareBuild(
  buildRef: RefObject<ShareImageBuild | null>,
  key: string,
  make: () => Promise<File>,
): Promise<File> {
  const current = buildRef.current;
  if (current?.key === key) return current.promise;

  const build: ShareImageBuild = { key, promise: make(), file: null };
  buildRef.current = build;
  build.promise.then(
    (file) => {
      build.file = file;
    },
    // 실패한 것을 남겨 두면 다음에 눌러도 같은 실패를 받아서 비워 두고 누를 때 다시 만든다
    () => {
      if (buildRef.current === build) buildRef.current = null;
    },
  );

  return build.promise;
}

export function useShareImage(notify: (text: string) => void): () => void {
  const { stem, type } = useResident();
  const { pose } = useCardPose();
  const key = `${stem}/${type}/${pose}`;
  const buildRef = useRef<ShareImageBuild | null>(null);
  const waitingRef = useRef(false);
  const deliveredAtRef = useRef(-Infinity);

  // 누른 뒤에 만들기 시작하면 기다리는 사이 iOS 가 공유창을 막아서 포즈가 바뀔 때마다 미리 만든다.
  // 실패는 getShareBuild 가 받아 비워 두므로 여기서는 알리지 않고 누를 때 다시 만든다
  useEffect(() => {
    void getShareBuild(buildRef, key, makeShareFile(stem, type, pose));
  }, [key, stem, type, pose]);

  const deliver = (file: File, options: { waited: boolean }) => {
    deliveredAtRef.current = performance.now();
    deliverShareFile(file, notify, options);
  };

  const shareImage = () => {
    // 다 만든 그림은 바로 건네져서 데스크톱 더블클릭이 두 장을 내려받는다. 건넨 직후 1초 안의 재클릭은 무시한다
    if (performance.now() - deliveredAtRef.current < 1000) return;

    const ready = buildRef.current;
    if (ready?.key === key && ready.file) {
      deliver(ready.file, { waited: false });
      return;
    }
    // 만드는 중에 다시 누른 것까지 받으면 다 만든 뒤 두 장이 나가서, 먼저 누른 것 하나만 기다린다
    if (waitingRef.current) return;

    waitingRef.current = true;
    getShareBuild(buildRef, key, makeShareFile(stem, type, pose))
      .then(
        (file) => deliver(file, { waited: true }),
        () => notify('이미지를 만들지 못했어요. 다시 눌러 주세요.'),
      )
      .finally(() => {
        waitingRef.current = false;
      });
  };

  return shareImage;
}
