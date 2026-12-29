import { NumberField } from './number-field';
import { SubmitButton } from './submit-button';

export function YearReply() {
  return (
    <>
      <div className="flex items-center justify-center gap-2.5 px-2.5 py-1.5 text-lg font-extrabold">
        <NumberField
          name="year"
          maxLength={4}
          placeholder="1998"
          suffix="년생이요"
          className="w-23"
        />
      </div>
      <SubmitButton>대답하기</SubmitButton>
    </>
  );
}
