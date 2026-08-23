import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { CheckCircle, XCircle, AlertCircle, X } from "lucide-react";
import { cn } from "../../lib/utils";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  toast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((message: string, type: ToastType = "success") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismiss = (id: string) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "pointer-events-auto flex items-start gap-3 min-w-72 max-w-sm px-4 py-3 rounded-[var(--radius-lg)] border shadow-lg text-sm font-medium animate-in slide-in-from-right-4 fade-in",
              t.type === "success" && "bg-[var(--card)] border-green-200 text-[var(--foreground)]",
              t.type === "error" && "bg-[var(--card)] border-red-200 text-[var(--foreground)]",
              t.type === "info" && "bg-[var(--card)] border-[var(--border)] text-[var(--foreground)]"
            )}
          >
            {t.type === "success" && <CheckCircle size={16} className="text-green-600 mt-0.5 shrink-0" />}
            {t.type === "error" && <XCircle size={16} className="text-red-600 mt-0.5 shrink-0" />}
            {t.type === "info" && <AlertCircle size={16} className="text-blue-600 mt-0.5 shrink-0" />}
            <span className="flex-1">{t.message}</span>
            <button onClick={() => dismiss(t.id)} className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
