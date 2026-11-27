import type { Task, TaskFilter, TaskSort } from "@/types";

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  return filter === "all" ? tasks : tasks.filter((t) => t.status === filter);
}

export const SORT_OPTIONS: { value: TaskSort; label: string }[] = [
  { value: "newest", label: "Terbaru" },
  { value: "oldest", label: "Terlama" },
  { value: "pending-first", label: "Pending dulu" },
  { value: "completed-first", label: "Completed dulu" },
];

export const FILTER_LABEL: Record<TaskFilter, string> = {
  all: "All",
  pending: "Pending",
  completed: "Completed",
};

type DateKey = "createdAt" | "completedAt";

/** Mengurutkan tanpa mengubah array asli. `by` menentukan tanggal acuan (Completed Tasks memakai completedAt). */
export function sortTasks(tasks: Task[], sort: TaskSort, by: DateKey = "createdAt"): Task[] {
  const time = (t: Task) => Date.parse((by === "completedAt" ? t.completedAt : undefined) ?? t.createdAt);
  const newestFirst = (a: Task, b: Task) => time(b) - time(a);
  const rank = (t: Task) => (t.status === "pending" ? 0 : 1);

  return [...tasks].sort((a, b) => {
    switch (sort) {
      case "oldest":
        return -newestFirst(a, b);
      case "pending-first":
        return rank(a) - rank(b) || newestFirst(a, b);
      case "completed-first":
        return rank(b) - rank(a) || newestFirst(a, b);
      default:
        return newestFirst(a, b);
    }
  });
}

export function countByStatus(tasks: Task[]): Record<TaskFilter, number> {
  const completed = tasks.filter((t) => t.status === "completed").length;
  return { all: tasks.length, completed, pending: tasks.length - completed };
}
