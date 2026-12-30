import type { Toast } from './use-toast';

interface CardToastProps {
  toast: Toast | null;
}

export function CardToast({ toast }: CardToastProps) {
  return (
    // 감싸개까지 숨겼다 보이면 스크린리더가 새로 생긴 알림 영역을 읽지 않아서 늘 둔다. 알약은 key 를 바꿔 같은 문구도 다시 읽힌다.
    // 화면 아래에 고정하면 맨 아래까지 내렸을 때 아래 버튼 줄을 가려서(좁은 화면에서 두 줄이 되면 더 많이) 버튼 줄 바로 위에 띄운다
    <div
      role="status"
      className="pointer-events-none absolute inset-x-0 bottom-full z-10 mb-3 flex justify-center"
    >
      {toast && (
        <p key={toast.id} className="rounded-[18px] bg-ink px-4 py-2.5 text-center text-white">
          {toast.text}
        </p>
      )}
    </div>
  );
}
