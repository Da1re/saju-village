/** 전각 숫자(１９９８)도 받으려고 NFKC 로 바꾼 뒤 숫자만 남긴다. 붙여넣기는 maxLength 를 넘을 수 있어 직접 자른다 */
export function toDigits(value: string, max: number) {
  return value.normalize('NFKC').replace(/\D/g, '').slice(0, max);
}
