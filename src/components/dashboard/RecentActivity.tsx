import { Check, Plus } from "lucide-react";
import type { Activity } from "@/types";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";

/** Aktivitas terbaru: tugas diselesaikan atau ditambahkan. */
export function RecentActivity({ items }: { items: Activity[] }) {
  if (items.length === 0) {
    return (
      <Card className="px-5 py-8 text-center text-sm text-muted">Belum ada aktivitas. Mulai dengan menambahkan tugas.</Card>
    );
  }
  return (
    <Card>
      <ul className="divide-y divide-line">
        {items.map((a) => {
          const done = a.type === "completed";
          return (
            <li key={a.id} className="flex items-start gap-3 px-4 py-3.5">
              <span
                className={cn(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                  done ? "bg-success/10 text-success-ink" : "bg-primary/10 text-primary-ink",
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden /> : <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />}
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-5 text-ink">
                  <span className="text-muted">{done ? "Menyelesaikan" : "Menambahkan"}</span> {a.taskTitle}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {a.folderName} · {formatRelative(a.at)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
