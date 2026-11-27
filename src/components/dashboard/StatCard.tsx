import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  hint?: string;
  tone?: "primary" | "success";
  children?: ReactNode;
}

/** Kartu statistik ringkas: label, angka besar, ikon outline dalam kotak tint, keterangan kecil. */
export function StatCard({ label, value, icon, hint, tone = "primary", children }: StatCardProps) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-muted">{label}</p>
          <p className="mt-2.5 text-[28px] font-semibold leading-none tracking-tight tabular-nums text-ink">{value}</p>
        </div>
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-control",
            tone === "success" ? "bg-success/10 text-success-ink" : "bg-primary/10 text-primary-ink",
          )}
        >
          {icon}
        </span>
      </div>
      {hint && <p className="mt-3 text-xs text-muted">{hint}</p>}
      {children}
    </Card>
  );
}
