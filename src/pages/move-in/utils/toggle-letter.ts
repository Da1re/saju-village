/** 모르면 비워 둘 수 있어야 해서 같은 글자를 다시 누르면 고른 것을 지운다 */
export function toggleLetter(current: string, letter: string): string {
  if (current === letter) return '';

  return letter;
}
