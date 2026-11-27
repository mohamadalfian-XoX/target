import { AlertTriangle } from "lucide-react";
import { Button } from "./Button";
import { Modal, ModalActions } from "./Modal";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

/** Dialog konfirmasi untuk aksi menghapus/mereset (PRD: semua operasi hapus wajib dikonfirmasi). */
export function ConfirmDialog({ open, title, description, confirmLabel = "Delete", onConfirm, onClose }: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-danger/10 text-danger">
          <AlertTriangle className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
        </span>
        <p className="pt-1 text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <ModalActions>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </ModalActions>
    </Modal>
  );
}
