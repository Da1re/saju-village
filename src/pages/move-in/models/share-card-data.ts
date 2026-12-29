import type { TypeCode } from '../constants';

/** 저장 이미지 한 장에 그리는 값. 생일을 그림에 넣지 않기로 해서 필드 자체를 두지 않는다 */
export interface ShareCardData {
  village: string;
  stemLabel: string;
  type: TypeCode | null;
  adjective: string;
  name: string;
  line: string;
  checkColor: string;
  photoColor: string;
  poseSrc: string;
  mate: {
    adjective: string;
    name: string;
    home: string;
    photoColor: string;
    poseSrc: string;
  };
  notice: string;
}
