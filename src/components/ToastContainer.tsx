import { CheckCircle2 } from 'lucide-react';
import { useStore } from './StoreContext';

export function ToastContainer() {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 pointer-events-none px-4 w-full max-w-md items-center"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white text-[12px] font-medium px-4 py-2.5 shadow-lg animate-modal-up"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D9A441] shrink-0" />
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  );
}
