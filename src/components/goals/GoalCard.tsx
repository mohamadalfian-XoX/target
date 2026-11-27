import { Link } from "react-router-dom";
import { ArrowDown, ArrowUp, FolderOpen, Pencil, Trash2 } from "lucide-react";
import type { Folder } from "@/types";
import type { Progress } from "@/lib/progress";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ActionMenu } from "@/components/ui/Menu";

interface GoalCardProps {
  folder: Folder;
  progress: Progress;
  onEdit: () => void;
  onDelete: () => void;
  onMove: (direction: "up" | "down") => void;
}

/** Kartu folder: cover rasio tetap 16:10, nama, deskripsi maks. 2 baris, jumlah tugas, progress bar tipis. */
export function GoalCard({ folder, progress, onEdit, onDelete, onMove }: GoalCardProps) {
  const href = `/goals/${folder.id}`;
  return (
    <Card interactive className="flex flex-col">
      <Link to={href} tabIndex={-1} aria-hidden className="block">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-t-card bg-ink/5">
          {folder.coverImage ? (
            <img src={folder.coverImage} alt="" loading="lazy" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">
              <FolderOpen className="h-8 w-8" strokeWidth={1.5} aria-hidden />
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={href}
            className="min-w-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <h3 className="truncate text-[15px] font-semibold tracking-tight text-ink">{folder.name}</h3>
          </Link>
          <div className="-mr-1.5 -mt-1">
            <ActionMenu
              size="sm"
              label={`Aksi untuk ${folder.name}`}
              actions={[
                { label: "Edit", icon: <Pencil className="h-4 w-4 text-muted" strokeWidth={1.75} />, onSelect: onEdit },
                { label: "Pindah ke atas", icon: <ArrowUp className="h-4 w-4 text-muted" strokeWidth={1.75} />, onSelect: () => onMove("up") },
                { label: "Pindah ke bawah", icon: <ArrowDown className="h-4 w-4 text-muted" strokeWidth={1.75} />, onSelect: () => onMove("down") },
                { label: "Delete", icon: <Trash2 className="h-4 w-4" strokeWidth={1.75} />, onSelect: onDelete, danger: true },
              ]}
            />
          </div>
        </div>

        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-[13px] leading-5 text-muted">
          {folder.description || "Belum ada deskripsi."}
        </p>

        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <StatusBadge status={progress.status} />
          <span className="tabular-nums">
            {progress.completed}/{progress.total} tugas
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3">
          <ProgressBar value={progress.percent} size="sm" label={`Progress ${folder.name}`} />
          <span className="w-9 shrink-0 text-right text-xs font-medium tabular-nums text-ink">{progress.percent}%</span>
        </div>
      </div>
    </Card>
  );
}
