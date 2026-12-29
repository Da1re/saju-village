import { ApplyLetterPair } from './apply-letter-pair';

/** index 를 데이터에 같이 적어 두어야 map 의 숫자 인덱스를 LetterIndex 로 단언하지 않아도 된다 */
const LETTER_PAIRS = [
  { index: 0, label: '첫째 글자', letters: ['E', 'I'] },
  { index: 1, label: '둘째 글자', letters: ['S', 'N'] },
  { index: 2, label: '셋째 글자', letters: ['T', 'F'] },
  { index: 3, label: '넷째 글자', letters: ['J', 'P'] },
] as const;

export function ApplyTypePicker() {
  return (
    <fieldset className="mt-5 min-w-0 border-t-[1.5px] border-dashed border-rule pt-4">
      <legend className="float-left mb-2 w-full font-extrabold">
        성격유형 <span className="text-[15px] font-bold text-soft">모르면 비워 두세요</span>
      </legend>
      <div className="clear-both grid grid-cols-4 gap-2">
        {LETTER_PAIRS.map((pair) => (
          <ApplyLetterPair
            key={pair.index}
            index={pair.index}
            label={pair.label}
            letters={pair.letters}
          />
        ))}
      </div>
    </fieldset>
  );
}
