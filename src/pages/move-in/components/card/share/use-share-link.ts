import { useResident } from '@/pages/move-in/hooks';
import { getShareText, getShareUrl } from '@/pages/move-in/utils';
import { canUseShareSheet } from './can-use-share-sheet';
import { isShareDismissed } from './share-errors';

export function useShareLink(notify: (text: string) => void): () => void {
  const { stem, type } = useResident();

  // clipboard 가 없는 환경(http 주소 등)에서는 writeText 를 부르는 순간 던져서 같은 실패로 받는다
  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      notify('링크를 복사했어요');
    } catch {
      notify('링크를 복사하지 못했어요');
    }
  };

  const shareLink = () => {
    const url = getShareUrl(window.location.href, stem, type);
    if (!canUseShareSheet()) {
      void copyLink(url);
      return;
    }

    // 공유창 promise 가 끝나지 않는 iOS 가 있어 기다리며 버튼을 잠그지 않는다. 겹쳐 누르면 InvalidStateError 로 와서 무시된다
    navigator
      .share({ title: '사주 마을', text: getShareText(stem, type), url })
      .catch((error: unknown) => {
        if (isShareDismissed(error)) return;
        void copyLink(url);
      });
  };

  return shareLink;
}
