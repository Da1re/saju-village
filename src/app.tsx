import { MoveInMain } from './pages/move-in';

export function App() {
  return (
    // 포털로 body 에 바로 붙는 요소는 이 기본 글꼴을 받지 못한다. 그런 게 생기면 그쪽에도 같은 클래스를 단다
    <main className="min-h-dvh font-game leading-game font-bold break-keep text-ink">
      <MoveInMain />
    </main>
  );
}
