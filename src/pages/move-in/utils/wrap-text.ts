type Measure = (text: string) => number;

function appendWord(lines: string[], word: string, maxWidth: number, measure: Measure): string[] {
  const last = lines.at(-1);
  if (last === undefined) return [word];

  const joined = `${last} ${word}`;
  if (measure(joined) <= maxWidth) return [...lines.slice(0, -1), joined];

  return [...lines, word];
}

/** 넘친 줄을 버리면 대사가 말없이 끊겨서, 남은 말이 있다는 걸 "…"로 보이게 한다 */
function ellipsize(line: string, maxWidth: number, measure: Measure): string {
  let cut = line;
  while (cut && measure(`${cut}…`) > maxWidth) cut = cut.slice(0, -1);

  return `${cut.trimEnd()}…`;
}

/**
 * 캔버스는 줄바꿈을 해 주지 않아 낱말 단위로 직접 나눈다. 한 낱말이 넓이보다 길면 쪼개지 않고 그 낱말만 한 줄에 둔다.
 * 그리는 글꼴로 재야 해서 넓이 재는 함수를 받는다
 */
export function wrapText(
  text: string,
  maxWidth: number,
  measure: Measure,
  maxLines = Infinity,
): string[] {
  const lines = text
    .split(/\s+/)
    .filter(Boolean)
    .reduce<string[]>((acc, word) => appendWord(acc, word, maxWidth, measure), []);
  if (lines.length <= maxLines) return lines;

  const kept = lines.slice(0, maxLines);

  return [...kept.slice(0, -1), ellipsize(kept[kept.length - 1], maxWidth, measure)];
}
