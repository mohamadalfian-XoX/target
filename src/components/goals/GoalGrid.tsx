import type { Folder, Task } from "@/types";
import { folderProgress } from "@/lib/progress";
import { Skeleton } from "@/components/ui/Skeleton";
import { Card } from "@/components/ui/Card";
import { GoalCard } from "./GoalCard";
import type { GoalModalsApi } from "./useGoalModals";

interface GoalGridProps {
  folders: Folder[];
  tasks: Task[];
  modals: GoalModalsApi;
  /** Dashboard memakai 2 kolom di sebelah panel aktivitas; My Goals memakai 3 kolom. */
  columns?: "two" | "three";
}

const columnClass = {
  two: "grid gap-5 sm:grid-cols-2",
  three: "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
};

export function GoalGrid({ folders, tasks, modals, columns = "three" }: GoalGridProps) {
  return (
    <div className={columnClass[columns]}>
      {folders.map((folder) => (
        <GoalCard
          key={folder.id}
          folder={folder}
          progress={folderProgress(folder.id, tasks)}
          onEdit={() => modals.openEdit(folder)}
          onDelete={() => modals.askDelete(folder)}
          onMove={modals.move}
        />
      ))}
    </div>
  );
}

export function GoalGridSkeleton({ count = 6, columns = "three" }: { count?: number; columns?: "two" | "three" }) {
  return (
    <div className={columnClass[columns]} aria-busy="true" aria-label="Memuat goals">
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} className="overflow-hidden">
          <Skeleton className="aspect-[16/10] w-full rounded-none" />
          <div className="space-y-3 p-4">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="mt-5 h-1.5 w-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}
