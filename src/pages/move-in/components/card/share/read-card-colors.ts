export interface CardColors {
  ink: string;
  line: string;
  soft: string;
  cream: string;
  paper: string;
  red: string;
  rule: string;
  pen: string;
  white: string;
}

function readColor(style: CSSStyleDeclaration, name: string): string {
  const value = style.getPropertyValue(name).trim();
  // Tailwind 는 클래스에 쓰인 색만 :root 변수로 내보낸다. 빈 값으로 그리면 엉뚱한 색이 찍혀서 그리기 전에 멈춘다
  if (!value) throw new Error(`${name} 색을 읽지 못했습니다.`);

  return value;
}

/** 색 값을 옮겨 적으면 디자인 토큰과 어긋나서 화면이 쓰는 토큰을 그대로 읽는다. 이름을 통째로 적어 두어야 검색으로 찾힌다 */
export function readCardColors(): CardColors {
  const style = getComputedStyle(document.documentElement);

  return {
    ink: readColor(style, '--color-ink'),
    line: readColor(style, '--color-line'),
    soft: readColor(style, '--color-soft'),
    cream: readColor(style, '--color-cream'),
    paper: readColor(style, '--color-paper'),
    red: readColor(style, '--color-red'),
    rule: readColor(style, '--color-rule'),
    pen: readColor(style, '--color-pen'),
    white: readColor(style, '--color-white'),
  };
}
