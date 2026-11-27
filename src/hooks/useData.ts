import { useMemo } from "react";
import { mockFolders, mockTasks } from "@/data/mockData";
import type { Folder, PreviewState, Task } from "@/types";
import { usePreviewState } from "./usePreviewState";

export interface AppData {
  status: PreviewState;
  folders: Folder[];
  tasks: Task[];
}

/**
 * Satu-satunya pintu akses data untuk halaman. Phase 1 membaca mock data;
 * Phase 3 cukup mengganti isi hook ini dengan listener Firebase tanpa mengubah halaman.
 */
export function useData(): AppData {
  const status = usePreviewState();
  return useMemo(
    () => (status === "ready" ? { status, folders: mockFolders, tasks: mockTasks } : { status, folders: [], tasks: [] }),
    [status],
  );
}
