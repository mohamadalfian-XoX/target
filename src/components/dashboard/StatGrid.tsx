import { CheckCircle2, FolderOpen, ListChecks, TrendingUp } from "lucide-react";
import type { Folder, Task } from "@/types";
import { overallProgress } from "@/lib/progress";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatCard } from "./StatCard";

const icon = "h-[18px] w-[18px]";

/**
 * Empat kartu (VDD): Total Goals, Total Tasks, Completed, Overall Progress.
 * "Tugas tersisa" (PRD 4.1) ditampilkan sebagai keterangan di kartu Total Tasks.
 */
export function StatGrid({ folders, tasks }: { folders: Folder[]; tasks: Task[] }) {
  const p = overallProgress(tasks);
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <StatCard label="Total Goals" value={folders.length} icon={<FolderOpen className={icon} strokeWidth={1.75} />} hint="Folder tujuan aktif" />
      <StatCard label="Total Tasks" value={p.total} icon={<ListChecks className={icon} strokeWidth={1.75} />} hint={`${p.pending} tugas tersisa`} />
      <StatCard label="Completed" value={p.completed} icon={<CheckCircle2 className={icon} strokeWidth={1.75} />} tone="success" hint="Tugas selesai" />
      <StatCard label="Overall Progress" value={`${p.percent}%`} icon={<TrendingUp className={icon} strokeWidth={1.75} />}>
        <ProgressBar className="mt-3.5" value={p.percent} label="Progress keseluruhan" />
      </StatCard>
    </div>
  );
}

export function StatGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-busy="true" aria-label="Memuat statistik">
      {Array.from({ length: 4 }, (_, i) => (
        <Card key={i} className="space-y-4 p-4 sm:p-5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-7 w-14" />
          <Skeleton className="h-3 w-24" />
        </Card>
      ))}
    </div>
  );
}
