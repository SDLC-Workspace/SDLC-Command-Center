import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, Info, OctagonAlert, X } from 'lucide-react';

export type ToastTone = 'success' | 'error' | 'info';

interface ToastItem {
  id: number;
  tone: ToastTone;
  message: string;
}

interface ToastContextValue {
  showToast: (message: string, tone?: ToastTone) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      const id = nextId.current++;
      setToasts((prev) => [...prev.slice(-3), { id, tone, message }]);
      window.setTimeout(() => dismiss(id), 4500);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-[var(--space-24)] right-[var(--space-24)] z-[60] flex w-full max-w-[380px] flex-col gap-[var(--space-8)]"
      >
        {toasts.map((t) => {
          const cfg =
            t.tone === 'success'
              ? { bg: 'bg-success-tint border-border text-success-text', Icon: CheckCircle2, role: 'status' as const }
              : t.tone === 'error'
              ? { bg: 'bg-danger-tint border-danger text-danger-text', Icon: OctagonAlert, role: 'alert' as const }
              : { bg: 'bg-page border-border text-ink', Icon: Info, role: 'status' as const };
          const { Icon } = cfg;
          return (
            <div
              key={t.id}
              role={cfg.role}
              className={`pointer-events-auto flex items-start gap-[12px] rounded-card border border-solid px-[var(--space-16)] py-[12px] ${cfg.bg}`}
            >
              <Icon size={18} strokeWidth={1.5} className="mt-[2px] shrink-0" aria-hidden="true" />
              <p className="min-w-0 flex-1 font-ui-14 text-ink">{t.message}</p>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismiss(t.id)}
                className="inline-flex size-[24px] shrink-0 items-center justify-center rounded-control text-secondary hover:bg-hover hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
              >
                <X size={14} strokeWidth={1.5} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      showToast: () => {
        // Safe no-op outside provider
      },
    };
  }
  return ctx;
}
