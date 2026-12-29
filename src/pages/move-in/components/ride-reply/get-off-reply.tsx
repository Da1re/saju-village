import { preload } from 'react-dom';
import { getSceneSrc } from '../../utils';
import { SubmitButton } from './submit-button';

export function GetOffReply() {
  // 내리자마자 지도가 날아가서 마지막 단계에서 미리 받는다. 대화 초반에 걸면 오래 안 쓰여 브라우저가 경고한다
  preload(getSceneSrc('map'), { as: 'image' });

  return <SubmitButton>내리기</SubmitButton>;
}
