const keys = new WeakMap<object, number>();
let lastKey = 0;

/**
 * 내용이 같아도 새로 만든 객체면 다른 key 를 준다.
 * react-hook-form 은 setError 를 부를 때마다 오류 객체를 새로 만들어서, 이 key 로 오류 글자를 다시 그리면
 * 같은 오류를 또 내도 role="alert" 가 다시 읽힌다(글자가 그대로면 스크린리더는 바뀐 게 없다고 본다)
 */
export function getInstanceKey(value: object): number {
  const known = keys.get(value);
  if (known !== undefined) return known;

  lastKey += 1;
  keys.set(value, lastKey);
  return lastKey;
}
