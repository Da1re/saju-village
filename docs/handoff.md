# 진행 상황

마지막 갱신: 2026-12-30 (작업 끝날 때마다 덮어쓰기)
읽는 순서: `CLAUDE.md` → 이 파일 → `docs/product.md`

## 1. 지금

- 기획, 그림, 시안 완료
- 앱 뼈대, 일간 계산, 택시 대화, 마을 도착·주민증·잘 맞는 이웃, 마을 지도, 신청서 완료 (main)
- 이미지 저장·공유 링크 완료 (main)
- 2000-01-01 무오 만세력 대조, 테스트 추가 (main)
- 장면 그림(택시·풍경·지도) 오른쪽 아래 별 표시 지움. 브랜치 `chore/remove-mark-v1-dalre`
  - 실행 `pnpm dev`, 검사 `pnpm typecheck` · `pnpm lint` · `pnpm test` · `pnpm build`
  - 코드 `src/pages/move-in/`
  - 일간 `utils/get-ilgan.ts`: `getIlgan(생일, 오늘)` → 주민 id, 또는 `not-exist` · `before-1900` · `future`
  - 화면 `components/ride/`·`ride-reply/`(택시), `apply/`(신청서), `arrive/`(도착), `card/`(주민증·이웃), `map/`(마을 지도). `move-in-container.tsx`가 view 맵으로 고르고, 택시·신청서일 때 위쪽 버튼 줄(`move-in-bar/`)을 화면 앞에 그린다
  - 칩 버튼은 `shared/chip-button.tsx`(이전·토글·주민증 보기)
  - 주민증 버튼 줄은 `card/actions/`(내 주민증 다섯 개·친구 주민증 세 개, 토스트). 저장·공유는 `card/share/`, 공유 카드 그리기는 `card/share/draw/`(1080×1350 캔버스)
  - 공유 링크 `?cat=<주민 id>&type=<성격유형>`. `hooks/use-shared-start.ts`가 첫 렌더에 한 번 읽어 스토어 초기값(친구 주민증)으로 넣는다. "나도 이사 가기"·"다시 하기"는 쿼리를 지운다
  - 폼 값(해·월·일·네 글자)은 react-hook-form 하나를 택시와 신청서가 함께 쓴다. 화면·단계·고른 길(mode)·주민 id·포즈는 zustand `store/move-in-store.ts`. 도착·주민증·지도는 `hooks/use-resident.ts`(고양이·유형만)로 읽는다. 생일은 "태어난 날" 줄만 `card/use-birth.ts`로 읽는다
  - 검사는 `utils/check-answers.ts`(해 → 날짜 → 유형). 신청서 제출과 택시 내리기가 함께 쓴다
  - 지도에서 고른 마을·고양이는 지도 안에만 있는 `store/map-store.ts`(들어갈 때마다 내 마을에서 시작)
  - 포즈 원본은 `design/characters/poses.json`을 `@design/*` 별칭으로 직접 읽는다(`constants/poses.ts`). 시안 데이터는 `constants/`(cats·pose-lines·first-pose·type-codes·bonds), 계산은 `utils/`(+ 테스트)
- 시안: `design/prototype/index.html`
  - 택시 대화 → 마을 도착 → 주민증 → 잘 맞는 이웃 → 마을 지도
  - "바로 쓰기" 누르면 신청서로 전환
  - 라이브러리 없는 HTML·CSS·JS. 앱에서는 `CLAUDE.md` 코드 규칙대로 새로 작성
- 대사, 질문, 마을 이름은 초안

## 2. 정한 것

- 결과 고양이는 한 마리
- 생일 → 고양이, 성격유형 → 마을, 둘 합쳐서 잘 맞는 이웃
- 성격유형은 상황 질문 4개 또는 직접 선택
- 태어난 시간·도시는 첫 버전에서 제외
- 스택: React 19, TypeScript, Vite, Tailwind, Vercel. 서버 없음
- TypeScript는 6.0 고정 (typescript-eslint 8.77이 6.1 미만만 지원)
- 생일은 1900-01-01부터 오늘까지 받는다. 일진은 자정 기준
- 순수 계산 함수는 기능 폴더의 `utils/`에 둔다
- 택시 대화는 시안 연출 그대로. 시안과 다른 점
  - 높이 단위 vh 대신 dvh (모바일 사파리 주소창)
  - 단계가 바뀐 직후 300ms 클릭·Enter 무시, Enter 누르고 있기·"이전" 더블클릭도 막음
  - 처음 들어온 greet 말고는 단계마다 첫 칸에 초점
  - 타이핑 글자는 스크린리더에서 숨기고 전체 대사를 따로 둠
  - "년생이요" 간격 5px (시안 10px)
- 마을 도착·주민증은 시안 그대로. 시안과 다른 점
  - 다음 포즈 순서는 시안이 아니라 `poses.json` 순서
  - vh 대신 dvh, 지도 확대 식의 높이는 도착 화면 컨테이너 높이
  - 고양이 사진 alt 비움(옆 글자와 중복), 화면이 바뀔 때 제목에 초점을 주되 테두리는 숨김
  - 지도 그림은 내리기 단계에서, 포즈 그림은 도착 화면에서 미리 받음
  - 주민증 버튼 줄은 나타난 직후 300ms 클릭 무시("주민증 받기" 더블클릭이 "다시 하기"로 떨어짐)
- 마을 지도는 시안 그대로. 시안과 다른 점
  - 이름표에 ", 내 마을"·", 단짝 마을"을 스크린리더용으로 붙이고 꼬리표 글자는 숨김
  - 초점 받은 이름표가 왼쪽 위 칩과 모바일 아래 판에 가리지 않게 스크롤 여백을 둠
  - 대사는 고양이 이름과 함께 통째로 읽힘(aria-atomic)
  - 유형이 없는 주민은 노을 언덕 마을에서 시작(`FALLBACK_SPOT`)
- 신청서는 시안 그대로. 시안과 다른 점
  - 날짜 칸은 name 없이 연결, 칸 넘김은 다음 칸이 비어 있을 때만
  - "다시 하기"는 마지막으로 고른 길(택시/신청서)로. 신청서로 들어올 때 초점이 사라졌으면 제목으로
  - 오류 문단을 늘 렌더하고, 오류 난 칸에 aria-invalid
  - 안 고른 글자 색은 soft(시안 색은 대비 부족), placeholder는 택시와 같은 hint
  - 택시에서 내릴 때도 신청서와 같은 검사. 성격유형이 일부만 있으면 빈 질문으로 돌려보내고 문구는 띄우지 않음
- 이미지 저장·공유는 시안이 없어 이렇게 정함
  - 저장 이미지는 공유용 카드를 캔버스로 따로 그림. 생일·일진은 넣지 않음
  - 손가락 화면이고 공유창이 있으면 공유창, 아니면 링크 복사·이미지 내려받기 + 토스트
  - 링크로 연 사람은 생일 줄 없는 친구 주민증 + "나도 이사 가기". 지도 꼬리표는 "친구"
  - 이미지는 주민증이 뜰 때·포즈를 바꿀 때 미리 만들어 둔다(아이폰은 기다린 뒤 공유창을 열면 거부)
  - 캔버스는 클래스에서 쓰이는 색 토큰만 읽을 수 있다(Tailwind가 쓰인 토큰만 `:root`에 내보냄). 종이 그림자는 그리기 코드에 값을 둔다
- 성격유형 16개 순서(`TYPE_CODES`)는 지도 지역 순서. 지도 이름표 Tab 순서로 쓴다
- 그림 경로는 `utils/get-pose-src.ts`에서 만든다(포즈·기본 자세·장면)
- 디자인 토큰은 `src/index.css`의 `@theme`, 기본 글꼴·색·줄높이는 `src/app.tsx`의 `<main>` 클래스
  - 쉼표로 여러 개 잇는 drop-shadow 토큰은 `@theme inline`에 둔다(일반 `@theme`이면 Tailwind 4.3이 var() 하나로 감싸 무효)
- 경로 별칭 `@design/*` → `design/*`, `@/*` → `src/*` (`tsconfig.app.json` paths + `vite.config.ts` `resolve.tsconfigPaths`). `@/*`는 세 단계 이상 올라가는 import에만 쓴다

## 3. 할 일

1. [x] 프로젝트 뼈대 (설정·의존성은 확인 후)
2. [x] 일간 계산 함수, 테스트 (`docs/product.md` 3절)
3. [x] 택시 대화
4. [x] 마을 도착, 주민증, 잘 맞는 이웃
5. [x] 마을 지도
6. [x] 신청서
7. [x] 이미지 저장, 공유 링크 (고양이 id, 성격유형만)
8. [ ] 공개 전: 대사 다듬기. 생성 이미지 이용 조건은 확인함(Google 생성형 AI 금지 사용 정책은 사람이 만든 것처럼 속이는 것만 금지). 「AI로 만든 그림」 안내는 화면에 넣지 않고 나중에 이용약관에 적는다. 비슷한 캐릭터 검색은 끝남(글 검색 기준 겹치는 캐릭터 없음. 보석 고양이는 포켓몬 에스피온과 연보라 털·이마 보석이 겹치지만 보석 색·꼬리·화풍이 달라 그대로 둠. 역이미지 검색은 하지 않음). 후보: 같은 오류로 다시 내면 스크린리더가 다시 읽지 않음(택시·신청서), 지도 이름표 roving tabindex, VoiceOver·iOS 실기기 확인. 저장·공유 후보: 앱 안 브라우저(카카오톡 등) 저장·공유, iOS 공유창에서 "이미지 저장"이 빠지거나 공유 promise가 끝나지 않는 문제(WebKit 255544, https 배포본에서 실기기로), 320px에서 토스트가 아래 버튼 줄을 가림, iOS에서 "이미지를 내려받았어요"가 실제 받기 전에 뜰 수 있음, 그림 불러오기 시간 제한
9. [x] 2000-01-01 무오 만세력 대조 후 테스트에 추가

## 4. 그림

- 고양이: `design/characters/<id>/<포즈>.png` (832×832), 기본 자세 `lineup/<id>.png` (640×640)
- id: `gap eul byeong jeong mu gi gyeong sin im gye`
- 화면용 WebP: `design/prototype/img/`
  - 고양이 `make_webp.py`, 택시·풍경·지도 `make_scene.py` (원본 폴더는 별을 지운 `private/source/scene/`)
  - 앱은 복사본 `public/img/`를 쓴다. WebP를 다시 만들면 같이 복사
- 원본 시트는 git에 없는 `private/`
- 기사님 말하는 입: 택시 그림 위에 `talk.webp` 겹치기
- 배경·소품 SVG로 그리지 않기 (고양이랑 안 어울림)
- Gemini 별 표시: 택시·풍경·지도 오른쪽 아래 별은 지웠다(`private/tools/remove_mark.py`, 원본 `private/source/poses/`는 그대로 두고 결과는 `private/source/scene/`). `lineup/gye.png` 꼬리 별은 계수 기본 자세를 `gye/wave.png`로 대체해 피함
