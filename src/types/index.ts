/**
 * Model data. Nama field mengikuti skema database di PRD bagian 8
 * (users/{uid}/folders dan users/{uid}/tasks) supaya Phase 3 (Firebase) tinggal menyambung.
 * Di UI, "folder" ditampilkan sebagai "Goal".
 */
export type TaskStatus = "pending" | "completed";
export type GoalStatus = "not-started" | "in-progress" | "completed";

export interface Folder {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  createdAt: string; // ISO timestamp
  updatedAt: string;
  sortOrder: number;
}

export interface Task {
  id: string;
  folderId: string;
  title: string;
  description?: string;
  image?: string;
  status: TaskStatus;
  targetDate?: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  sortOrder: number;
}

export interface Activity {
  id: string;
  type: "completed" | "created";
  taskTitle: string;
  folderName: string;
  at: string;
}

export type TaskFilter = "all" | "pending" | "completed";
export type TaskSort = "newest" | "oldest" | "pending-first" | "completed-first";
export type ThemeMode = "light" | "dark";
/** Hanya untuk meninjau tampilan Phase 1 lewat ?state=empty|loading|error */
export type PreviewState = "ready" | "empty" | "loading" | "error";
