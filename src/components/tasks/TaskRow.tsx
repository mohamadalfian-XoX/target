import { useState } from "react";
import { Calendar, FolderOpen, ImagePlus, Pencil, Trash2 } from "lucide-react";
import type { Task } from "@/types";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Checkbox } from "@/components/ui/Checkbox";
import { IconButton } from "@/components/ui/IconButton";
import { ActionMenu } from "@/components/ui/Menu";

interface TaskRowProps {
  task: Task;
  /** Ditampilkan di All/Completed Tasks agar jelas tugas milik goal mana. */
  folderName?: string;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onOpenImage: (task: Task) => void;
}

/**
 * Baris tugas: checkbox, judul, deskripsi opsional, target tanggal opsional, thumbnail opsional.
 * Phase 1: centang hanya animasi visual (tidak disimpan dan belum memengaruhi progress).
 */
export function TaskRow({ task, folderName, onEdit, onDelete, onOpenImage }: TaskRowProps) {
  const [checked, setChecked] = useState(task.status === "completed");

  return (
    <li className="flex items-start gap-3 px-4 py-3.5 transition-colors duration-150 ease-soft hover:bg-ink/[0.025] sm:px-5">
      <div className="pt-0.5">
        <Checkbox checked={checked} onChange={setChecked} label={`Tandai selesai: ${task.title}`} />
      </div>

      <div className="min-w-0 flex-1 pl-1.5">
        <p className={cn("text-sm font-medium leading-5 transition-colors duration-150 ease-soft", checked ? "text-muted line-through decoration-muted/50" : "text-ink")}>
          {task.title}
        </p>
        {task.description && <p className="mt-0.5 line-clamp-2 text-[13px] leading-5 text-muted">{task.description}</p>}
        {(folderName || task.targetDate || (checked && task.completedAt)) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            {folderName && (
              <span className="inline-flex items-center gap-1">
                <FolderOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                {folderName}
              </span>
            )}
            {task.targetDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                {formatDate(task.targetDate)}
              </span>
            )}
            {checked && task.completedAt && <span>Selesai {formatDate(task.completedAt)}</span>}
          </div>
        )}
      </div>

      {task.image ? (
        <button
          type="button"
          onClick={() => onOpenImage(task)}
          aria-label={`Buka gambar: ${task.title}`}
          className="shrink-0 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <img src={task.image} alt="" loading="lazy" className="h-12 w-12 rounded-control border border-line object-cover transition-opacity duration-150 ease-soft hover:opacity-85" />
        </button>
      ) : (
        <IconButton label="Add image" size="sm" onClick={() => onEdit(task)}>
          <ImagePlus className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        </IconButton>
      )}

      <div className="-mr-1.5">
        <ActionMenu
          size="sm"
          label={`Aksi untuk ${task.title}`}
          actions={[
            { label: "Edit", icon: <Pencil className="h-4 w-4 text-muted" strokeWidth={1.75} />, onSelect: () => onEdit(task) },
            { label: "Delete", icon: <Trash2 className="h-4 w-4" strokeWidth={1.75} />, onSelect: () => onDelete(task), danger: true },
          ]}
        />
      </div>
    </li>
  );
}
