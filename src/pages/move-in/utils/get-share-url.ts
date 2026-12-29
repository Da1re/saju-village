import type { StemId, TypeCode } from '../constants';

/** 공유 앱이 해시를 자르는 경우가 있어 쿼리로 담는다. 배포 하위 경로는 그대로 두고 원래 쿼리·해시는 버린다 */
export function getShareUrl(href: string, stem: StemId, type: TypeCode | null): string {
  const url = new URL(href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('cat', stem);
  if (type) url.searchParams.set('type', type);

  return url.toString();
}
