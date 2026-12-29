# 진행 상황

마지막 갱신: 2026-12-29 (작업 끝날 때마다 덮어쓰기)
읽는 순서: `CLAUDE.md` → 이 파일 → `docs/product.md`

## 1. 지금

- 기획, 그림, 시안 완료
- 앱 뼈대, 일간 계산 함수 완료 (main)
- 택시 대화 완료. 브랜치 `feat/taxi-ride-v1-dalre`
  - 실행 `pnpm dev`, 검사 `pnpm typecheck` · `pnpm lint` · `pnpm test` · `pnpm build`
  - 코드 `src/pages/move-in/`
  - 일간 `utils/get-ilgan.ts`: `getIlgan(생일, 오늘)` → 주민 id, 또는 `not-exist` · `before-1900` · `future`
  - 화면 `components/ride/`(장면·대화창·타이핑), `components/ride-reply/`(단계별 대답)
  - 단계 `constants/ride-steps.ts`, 대사 `constants/ride-script.ts`(시안 그대로)
  - 폼 값(해·월·일·네 글자)은 react-hook-form, 화면·단계·주민 id는 zustand `store/move-in-store.ts`
  - 내리면 임시 도착 화면 `components/arrive/arrive-placeholder.tsx`(주민 id, 성격유형, 다시 타기). 할 일 4에서 바꾼다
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
- 디자인 토큰은 `src/index.css`의 `@theme`, 기본 글꼴·색·줄높이는 `src/app.tsx`의 `<main>` 클래스
- 경로 별칭 없음. 할 일 4에서 `../../../`가 생기면 그때 제안

## 3. 할 일

1. [x] 프로젝트 뼈대 (설정·의존성은 확인 후)
2. [x] 일간 계산 함수, 테스트 (`docs/product.md` 3절)
3. [x] 택시 대화
4. [ ] 마을 도착, 주민증, 잘 맞는 이웃 (임시 도착 화면 교체. 제목에 초점을 줄 때 생기는 파란 테두리를 둘지 정하기)
5. [ ] 마을 지도
6. [ ] 신청서
7. [ ] 이미지 저장, 공유 링크 (고양이 id, 성격유형만)
8. [ ] 공개 전: 비슷한 캐릭터 검색, 생성 이미지 이용 조건, 대사 다듬기
9. [ ] 2000-01-01 무오 만세력 대조 후 테스트에 추가

## 4. 그림

- 고양이: `design/characters/<id>/<포즈>.png` (832×832), 기본 자세 `lineup/<id>.png` (640×640)
- id: `gap eul byeong jeong mu gi gyeong sin im gye`
- 화면용 WebP: `design/prototype/img/`
  - 고양이 `make_webp.py`, 택시·풍경·지도 `make_scene.py`
  - 앱은 복사본 `public/img/`를 쓴다. WebP를 다시 만들면 같이 복사
- 원본 시트는 git에 없는 `private/`
- 기사님 말하는 입: 택시 그림 위에 `talk.webp` 겹치기
- 배경·소품 SVG로 그리지 않기 (고양이랑 안 어울림)
- Gemini 별 표시: `lineup/gye.png` 꼬리, 택시·풍경·지도 오른쪽 아래. 계수 기본 자세는 `gye/wave.png`로 대체
