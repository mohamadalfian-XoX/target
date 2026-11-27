import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePresence } from "@/hooks/usePresence";
import { cn } from "@/lib/cn";

type ModalSize = "sm" | "md" | "lg";

const sizes: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: ModalSize;
  children: ReactNode;
}

/** Fade + scale kecil (200 ms). Escape dan klik latar menutup; fokus dikembalikan ke pemicu. */
export function Modal({ open, onClose, title, description, size = "md", children }: ModalProps) {
  const { mounted, visible } = usePresence(open, 200);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    const panel = panelRef.current;
    if (mounted && open && panel && !panel.contains(document.activeElement)) panel.focus();
  }, [mounted, open]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        aria-hidden
        onClick={onClose}
        className={cn("absolute inset-0 bg-slate-950/50 transition-opacity duration-200 ease-soft", visible ? "opacity-100" : "opacity-0")}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto rounded-card border border-line bg-surface shadow-modal outline-none transition duration-200 ease-soft",
          sizes[size],
          visible ? "scale-100 opacity-100" : "scale-[0.97] opacity-0",
        )}
      >
        <div className="px-5 pt-5 sm:px-6 sm:pt-6">
          <h2 id={titleId} className="text-lg font-semibold tracking-tight text-ink">
            {title}
          </h2>
          {description && <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>}
        </div>
        <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/** Baris tombol di bawah modal: bertumpuk penuh lebar di mobile, sejajar di desktop. */
export function ModalActions({ children }: { children: ReactNode }) {
  return <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end [&>*]:w-full sm:[&>*]:w-auto">{children}</div>;
}
