import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { TaskSort } from "@/types";
import { useData } from "@/hooks/useData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useRetry } from "@/hooks/useRetry";
import { sortTasks } from "@/lib/tasks";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { PageHeader } from "@/components/layout/PageHeader";
import { TaskList, TaskListSkeleton } from "@/components/tasks/TaskList";
import { TaskToolbar } from "@/components/tasks/TaskToolbar";
import { useTaskModals } from "@/components/tasks/useTaskModals";

const completedSort: { value: TaskSort; label: string }[] = [
  { value: "newest", label: "Terbaru" },
  { value: "oldest", label: "Terlama" },
];

export default function CompletedTasksPage() {
  useDocumentTitle("Completed Tasks");
  const { status, folders, tasks } = useData();
  const taskModals = useTaskModals(folders);
  const retry = useRetry();
  const [sort, setSort] = useState<TaskSort>("newest");

  const completed = tasks.filter((t) => t.status === "completed");

  let body;
  if (status === "loading") body = <TaskListSkeleton rows={6} />;
  else if (status === "error") body = <ErrorState onRetry={retry} />;
  else if (completed.length === 0)
    body = (
      <EmptyState
        icon={<CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />}
        title="Belum ada tugas yang selesai"
        description="Tugas yang kamu centang akan muncul di sini sebagai riwayat pencapaianmu."
      />
    );
  else
    body = (
      <>
        <TaskToolbar hideFilter filter="completed" onFilterChange={() => undefined} counts={{ all: 0, pending: 0, completed: 0 }} sort={sort} onSortChange={setSort} sortOptions={completedSort} />
        <TaskList tasks={sortTasks(completed, sort, "completedAt")} folders={folders} modals={taskModals} empty={null} />
      </>
    );

  return (
    <>
      <PageHeader
        title="Completed Tasks"
        description={status === "ready" && completed.length > 0 ? `${completed.length} tugas sudah kamu selesaikan` : "Riwayat tugas yang sudah selesai."}
      />
      {body}
      {taskModals.element}
    </>
  );
}
