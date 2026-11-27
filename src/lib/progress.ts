import type { GoalStatus, Task } from "@/types";

export interface Progress {
  total: number;
  completed: number;
  pending: number;
  percent: number;
  status: GoalStatus;
}

/**
 * PRD 4.5: progress = completed / total × 100%. Tanpa tugas → 0%.
 * Status: Not Started (0), In Progress (1–99), Completed (100).
 * Pembulatan dijaga agar status dan angka selalu konsisten (mis. 299/300 tidak tampil 100%).
 */
export function calcProgress(tasks: Task[]): Progress {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  let percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  if (completed > 0 && percent === 0) percent = 1;
  if (completed < total && percent === 100) percent = 99;

  const status: GoalStatus =
    completed === 0 ? "not-started" : completed === total ? "completed" : "in-progress";
  return { total, completed, pending: total - completed, percent, status };
}

export const folderProgress = (folderId: string, tasks: Task[]): Progress =>
  calcProgress(tasks.filter((t) => t.folderId === folderId));

/** Progress keseluruhan dihitung dari semua tugas, bukan rata-rata persentase folder. */
export const overallProgress = (tasks: Task[]): Progress => calcProgress(tasks);

export const STATUS_LABEL: Record<GoalStatus, string> = {
  "not-started": "Not Started",
  "in-progress": "In Progress",
  completed: "Completed",
};
