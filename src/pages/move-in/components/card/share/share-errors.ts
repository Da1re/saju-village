function isDomError(error: unknown, name: string): boolean {
  return error instanceof DOMException && error.name === name;
}

/** 사용자가 공유창을 닫았거나(AbortError) 앞 공유창이 아직 열려 있을 때(InvalidStateError)는 실패가 아니라 알리지 않는다 */
export function isShareDismissed(error: unknown): boolean {
  return isDomError(error, 'AbortError') || isDomError(error, 'InvalidStateError');
}

/** 그림을 기다리는 사이 누른 동작의 유효 시간이 지나면 브라우저가 공유창을 막는다. 다시 누르면 바로 열린다 */
export function isShareBlocked(error: unknown): boolean {
  return isDomError(error, 'NotAllowedError');
}
