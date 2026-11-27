import type { ReactNode } from "react";
import type { GoalStatus } from "@/types";
import { STATUS_LABEL } from "@/lib/progress";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "primary" | "success";

const tones: Record<Tone, string> = {
  neutral: "bg-ink/5 text-muted",
  primary: "bg-primary/10 text-primary-ink",
  success: "bg-success/10 text-success-ink",
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium", tones[tone])}>
      {children}
    </span>
  );
}

const statusTone: Record<GoalStatus, Tone> = {
  "not-started": "neutral",
  "in-progress": "primary",
  completed: "success",
};

export function StatusBadge({ status }: { status: GoalStatus }) {
  return <Badge tone={statusTone[status]}>{STATUS_LABEL[status]}</Badge>;
}
