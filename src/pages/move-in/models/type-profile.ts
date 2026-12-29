export interface TypeProfile {
  adjective: string;
  village: string;
  /** map.webp 위 마을 이름표 자리. 왼쪽 위가 0, 오른쪽 아래가 1 */
  spot: readonly [number, number];
}
