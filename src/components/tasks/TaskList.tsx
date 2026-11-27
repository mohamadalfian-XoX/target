import type { ReactNode } from "react";
import type { Folder, Task } from "@/types";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { TaskRow } from "./TaskRow";
import type { TaskModalsApi } from "./useTaskModals";

interface TaskListProps {
  tasks: Task[];
  modals: TaskModalsApi;
  /** Bila diberikan, tiap baris menampilkan nama goal-nya. */
  folders?: Folder[];
  empty: ReactNode;
}

export function TaskList({ tasks, modals, folders, empty }: TaskListProps) {
  if (tasks.length === 0) return <>{empty}</>;
  const nameOf = folders ? new Map(folders.map((f) => [f.id, f.name])) : null;

  return (
    <Card>
      <ul className="divide-y divide-line">
        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            folderName={nameOf?.get(task.folderId)}
            onEdit={modals.openEdit}
            onDelete={modals.askDelete}
            onOpenImage={modals.openImage}
          />
        ))}
      </ul>
    </Card>
  );
}

export function TaskListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <Card aria-busy="true" aria-label="Memuat tugas">
      <ul className="divide-y divide-line">
        {Array.from({ length: rows }, (_, i) => (
          <li key={i} className="flex items-start gap-3 px-4 py-4 sm:px-5">
            <Skeleton className="h-5 w-5 rounded-md" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-2/3" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
