import { useRef, useState } from "react";
import { FileJson } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal, ModalActions } from "@/components/ui/Modal";

export interface ImportSummary {
  goals: number;
  tasks: number;
  images: number;
}

interface ImportModalProps {
  open: boolean;
  summary: ImportSummary;
  onClose: () => void;
  onImport: (mode: "replace" | "merge") => void;
}

export function ImportModal({ open, summary, onClose, onImport }: ImportModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Import Backup" description="Pulihkan data dari file backup JSON Targetku.">
      <ImportFlow summary={summary} onClose={onClose} onImport={onImport} />
    </Modal>
  );
}

/**
 * Dua langkah: pilih file → pratinjau ringkasan + pilih replace/merge (PRD 4.7).
 * Phase 1: ringkasan memakai data contoh; validasi struktur JSON sungguhan hadir di Phase 4.
 */
function ImportFlow({ summary, onClose, onImport }: Omit<ImportModalProps, "open">) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [mode, setMode] = useState<"replace" | "merge">("merge");

  if (!fileName) {
    return (
      <div>
        <input
          ref={inputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-2 rounded-card border border-dashed border-line-strong px-4 py-10 text-center transition-colors duration-150 ease-soft hover:bg-ink/[0.025] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <FileJson className="h-7 w-7 text-muted" strokeWidth={1.5} aria-hidden />
          <span className="text-sm font-medium text-ink">Pilih file backup (.json)</span>
          <span className="text-xs text-muted">Struktur file akan diperiksa sebelum data diimpor.</span>
        </button>
        <ModalActions>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </ModalActions>
      </div>
    );
  }

  return (
    <div>
      <div className="rounded-control border border-line bg-ink/[0.025] p-4">
        <p className="truncate text-sm font-medium text-ink">{fileName}</p>
        <dl className="mt-3 grid grid-cols-3 gap-3 text-center">
          {(
            [
              ["Goals", summary.goals],
              ["Tasks", summary.tasks],
              ["Images", summary.images],
            ] as const
          ).map(([label, value]) => (
            <div key={label}>
              <dd className="text-xl font-semibold tabular-nums text-ink">{value}</dd>
              <dt className="text-xs text-muted">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted">Pratinjau ini memakai data contoh (Phase 1).</p>
      </div>

      <fieldset className="mt-4 space-y-2">
        <legend className="mb-1.5 text-[13px] font-medium text-ink">Cara mengimpor</legend>
        {(
          [
            ["merge", "Merge", "Gabungkan dengan data yang sudah ada."],
            ["replace", "Replace", "Ganti semua data saat ini dengan isi file."],
          ] as const
        ).map(([value, title, hint]) => (
          <label
            key={value}
            className="flex cursor-pointer items-start gap-3 rounded-control border border-line p-3 transition-colors duration-150 ease-soft hover:bg-ink/[0.025] has-[:checked]:border-primary has-[:checked]:bg-primary/5"
          >
            <input type="radio" name="import-mode" value={value} checked={mode === value} onChange={() => setMode(value)} className="mt-0.5 h-4 w-4 accent-primary" />
            <span>
              <span className="block text-sm font-medium text-ink">{title}</span>
              <span className="block text-[13px] text-muted">{hint}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <ModalActions>
        <Button variant="secondary" onClick={() => setFileName("")}>
          Back
        </Button>
        <Button onClick={() => onImport(mode)}>Import Data</Button>
      </ModalActions>
    </div>
  );
}
