import { useState } from "react";
import { Link } from "react-router-dom";
import { ListChecks, Plus } from "lucide-react";
import type { TaskFilter, TaskSort } from "@/types";
import { useData } from "@/hooks/useData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useRetry } from "@/hooks/useRetry";
import { countByStatus, filterTasks, sortTasks } from "@/lib/tasks";
import { Button, buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { PageHeader } from "@/components/layout/PageHeader";
import { TaskList, TaskListSkeleton } from "@/components/tasks/TaskList";
import { TaskToolbar } from "@/components/tasks/TaskToolbar";
import { useTaskModals } from "@/components/tasks/useTaskModals";

const emptyByFilter: Record<TaskFilter, string> = {
  all: "",
  pending: "Tidak ada tugas yang tertunda. Kerja bagus!",
  completed: "Belum ada tugas yang selesai.",
};

export default function AllTasksPage() {
  useDocumentTitle("All Tasks");
  const { status, folders, tasks } = useData();
  const taskModals = useTaskModals(folders);
  const retry = useRetry();
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [sort, setSort] = useState<TaskSort>("newest");

  const addTask = (
    <Button icon={<Plus className="h-4 w-4" strokeWidth={2} />} onClick={taskModals.openCreate} disabled={folders.length === 0}>
      Add Task
    </Button>
  );

  let body;
  if (status === "loading") body = <TaskListSkeleton rows={8} />;
  else if (status === "error") body = <ErrorState onRetry={retry} />;
  else if (tasks.length === 0)
    body = (
      <EmptyState
        icon={<ListChecks className="h-6 w-6" strokeWidth={1.75} />}
        title="Belum ada tugas"
        description="Buat goal terlebih dahulu, lalu tambahkan tugas di dalamnya. Semua tugasmu akan muncul di sini."
        action={
          <Link to="/goals" className={buttonStyles("primary")}>
            Buka My Goals
          </Link>
        }
      />
    );
  else {
    const visible = sortTasks(filterTasks(tasks, filter), sort);
    body = (
      <>
        <TaskToolbar filter={filter} onFilterChange={setFilter} counts={countByStatus(tasks)} sort={sort} onSortChange={setSort} />
        <TaskList
          tasks={visible}
          folders={folders}
          modals={taskModals}
          empty={<EmptyState icon={<ListChecks className="h-6 w-6" strokeWidth={1.75} />} title="Tidak ada tugas yang cocok" description={emptyByFilter[filter]} />}
        />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="All Tasks"
        description={status === "ready" && tasks.length > 0 ? `${tasks.length} tugas dari ${folders.length} goals` : "Semua tugas dari seluruh goal."}
        actions={addTask}
      />
      {body}
      {taskModals.element}
    </>
  );
}
