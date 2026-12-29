import type { ComponentType } from 'react';
import type { RideStep } from '../../constants';
import { BirthdayReply } from './birthday-reply';
import { GetOffReply } from './get-off-reply';
import { GreetReply } from './greet-reply';
import { QuestionReply } from './question-reply';
import { YearReply } from './year-reply';

/** 렌더 중에 컴포넌트를 만들면 단계마다 상태가 날아가서 모듈 레벨 맵에서 꺼내 쓴다 */
export const REPLY_BY_STEP: Record<RideStep, ComponentType> = {
  greet: GreetReply,
  year: YearReply,
  birthday: BirthdayReply,
  q0: QuestionReply,
  q1: QuestionReply,
  q2: QuestionReply,
  q3: QuestionReply,
  'get-off': GetOffReply,
};
