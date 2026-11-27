import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function Alert({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-card border border-primary/20 bg-primary/5 p-4 text-sm">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" strokeWidth={1.75} aria-hidden />
      <div className="min-w-0">
        {title && <p className="font-medium text-ink">{title}</p>}
        <div className="leading-relaxed text-muted">{children}</div>
      </div>
    </div>
  );
}
