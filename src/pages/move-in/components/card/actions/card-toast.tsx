import type { Toast } from './use-toast';

interface CardToastProps {
  toast: Toast | null;
}

export function CardToast({ toast }: CardToastProps) {
  return (
    // 감싸개까지 숨겼다 보이면 스크린리더가 새로 생긴 알림 영역을 읽지 않아서 늘 둔다. 알약은 key 를 바꿔 같은 문구도 다시 읽힌다
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-10 flex justify-center px-4"
    >
      {toast && (
        <p key={toast.id} className="rounded-[18px] bg-ink px-4 py-2.5 text-center text-white">
          {toast.text}
        </p>
      )}
    </div>
  );
}
