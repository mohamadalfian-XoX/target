import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { usePresence } from "@/hooks/usePresence";
import { cn } from "@/lib/cn";

interface ToastContextValue {
  toast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const timer = useRef<number>();
  const { mounted, visible } = usePresence(open, 200);

  const toast = useCallback((next: string) => {
    setMessage(next);
    setOpen(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 3200);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 lg:bottom-8">
          <div
            role="status"
            className={cn(
              "pointer-events-auto flex max-w-sm items-center gap-2.5 rounded-control border border-line bg-surface px-4 py-3 text-sm text-ink shadow-lift transition duration-200 ease-soft",
              visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-success-ink" strokeWidth={1.75} aria-hidden />
            <span>{message}</span>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast harus dipakai di dalam ToastProvider");
  return ctx;
}
