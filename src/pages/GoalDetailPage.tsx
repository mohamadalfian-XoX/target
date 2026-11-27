import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FolderOpen, ListChecks, Pencil, Plus, Trash2 } from "lucide-react";
import type { TaskFilter, TaskSort } from "@/types";
import { useData } from "@/hooks/useData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useRetry } from "@/hooks/useRetry";
import { calcProgress } from "@/lib/progress";
import { countByStatus, filterTasks, sortTasks } from "@/lib/tasks";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { ActionMenu } from "@/components/ui/Menu";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Skeleton } from "@/components/ui/Skeleton";
import { useGoalModals } from "@/components/goals/useGoalModals";
import { TaskList, TaskListSkeleton } from "@/components/tasks/TaskList";
import { TaskToolbar } from "@/components/tasks/TaskToolbar";
import { useTaskModals } from "@/components/tasks/useTaskModals";

const emptyByFilter: Record<TaskFilter, string> = {
  all: "",
  pending: "Semua tugas di goal ini sudah selesai. Kerja bagus!",
  completed: "Belum ada tugas yang selesai di goal ini.",
};

export default function GoalDetailPage() {
  const { folderId } = useParams();
  const navigate = useNavigate();
  const { status, folders, tasks } = useData();
  const retry = useRetry();
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [sort, setSort] = useState<TaskSort>("newest");

  const folder = folders.find((f) => f.id === folderId);
  useDocumentTitle(folder?.name ?? "Goal");
  const goalModals = useGoalModals({ onDeleted: () => navigate("/goals") });
  const taskModals = useTaskModals(folders, folderId);

  const back = (
    <Link to="/goals" className="mb-4 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted transition-colors duration-150 ease-soft hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary">
      <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden />
      My Goals
    </Link>
  );

  if (status === "loading") {
    return (
      <>
        {back}
        <Card className="mb-6 overflow-hidden">
          <Skeleton className="aspect-[16/5] w-full rounded-none" />
          <div className="space-y-3 p-6">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-2 w-full" />
          </div>
        </Card>
        <TaskListSkeleton />
      </>
    );
  }
  if (status === "error") {
    return (
      <>
        {back}
        <ErrorState onRetry={retry} />
      </>
    );
  }
  if (!folder) {
    return (
      <>
        {back}
        <EmptyState
          icon={<FolderOpen className="h-6 w-6" strokeWidth={1.75} />}
          title="Goal tidak ditemukan"
          description="Goal ini mungkin sudah dihapus atau tautannya keliru."
          action={
            <Link to="/goals" className={buttonStyles("primary")}>
              Kembali ke My Goals
            </Link>
          }
        />
      </>
    );
  }

  const folderTasks = tasks.filter((t) => t.folderId === folder.id);
  const progress = calcProgress(folderTasks);
  const visible = sortTasks(filterTasks(folderTasks, filter), sort);
  const addTask = (
    <Button className="flex-1 sm:flex-none" icon={<Plus className="h-4 w-4" strokeWidth={2} />} onClick={taskModals.openCreate}>
      Add Task
    </Button>
  );

  const empty =
    folderTasks.length === 0 ? (
      <EmptyState
        icon={<ListChecks className="h-6 w-6" strokeWidth={1.75} />}
        title="Belum ada tugas di goal ini"
        description="Pecah tujuanmu menjadi langkah-langkah kecil yang bisa dicentang satu per satu."
        action={addTask}
      />
    ) : (
      <EmptyState icon={<ListChecks className="h-6 w-6" strokeWidth={1.75} />} title="Tidak ada tugas yang cocok" description={emptyByFilter[filter]} />
    );

  return (
    <>
      {back}
      <Card className="mb-6">
        <div className="aspect-[16/7] max-h-52 w-full overflow-hidden rounded-t-card bg-ink/5 sm:aspect-[16/5]">
          {folder.coverImage ? (
            <img src={folder.coverImage} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">
              <FolderOpen className="h-10 w-10" strokeWidth={1.5} aria-hidden />
            </div>
          )}
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-semibold tracking-tight text-ink">{folder.name}</h1>
                <StatusBadge status={progress.status} />
              </div>
              {folder.description && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{folder.description}</p>}
            </div>
            <div className="flex items-center gap-2">
              {addTask}
              <ActionMenu
                label="Aksi goal"
                actions={[
                  { label: "Edit goal", icon: <Pencil className="h-4 w-4 text-muted" strokeWidth={1.75} />, onSelect: () => goalModals.openEdit(folder) },
                  { label: "Delete goal", icon: <Trash2 className="h-4 w-4" strokeWidth={1.75} />, onSelect: () => goalModals.askDelete(folder), danger: true },
                ]}
              />
            </div>
          </div>
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted">
                {progress.completed} dari {progress.total} tugas selesai
              </span>
              <span className="font-medium tabular-nums text-ink">{progress.percent}%</span>
            </div>
            <ProgressBar value={progress.percent} label={`Progress ${folder.name}`} />
          </div>
        </div>
      </Card>

      {folderTasks.length > 0 && (
        <TaskToolbar filter={filter} onFilterChange={setFilter} counts={countByStatus(folderTasks)} sort={sort} onSortChange={setSort} />
      )}
      <TaskList tasks={visible} modals={taskModals} empty={empty} />

      {goalModals.element}
      {taskModals.element}
    </>
  );
}
