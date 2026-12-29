/** design/characters/poses.json 의 주민 한 명 몫. 그림 쪽 파일이 원본이라 그 모양을 그대로 따른다 */
export interface PoseSet {
  main: string;
  poses: { file: string; label: string }[];
}
