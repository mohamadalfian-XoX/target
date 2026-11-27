import type { Activity, Folder, Task } from "@/types";

/** Aktivitas terbaru diturunkan dari data tugas: tugas selesai dicentang dan tugas baru dibuat. */
export function getRecentActivity(folders: Folder[], tasks: Task[], limit = 6): Activity[] {
  const nameOf = new Map(folders.map((f) => [f.id, f.name]));
  const items: Activity[] = [];
  for (const t of tasks) {
    const folderName = nameOf.get(t.folderId) ?? "";
    if (t.completedAt) items.push({ id: `${t.id}-done`, type: "completed", taskTitle: t.title, folderName, at: t.completedAt });
    items.push({ id: `${t.id}-new`, type: "created", taskTitle: t.title, folderName, at: t.createdAt });
  }
  return items.sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).slice(0, limit);
}
