import type { Task } from "@/types";
import { Button } from "@/components/ui/Button";
import { Modal, ModalActions } from "@/components/ui/Modal";

interface TaskImageViewerProps {
  open: boolean;
  task?: Task;
  onClose: () => void;
}

/** Thumbnail dibuka lebih besar. */
export function TaskImageViewer({ open, task, onClose }: TaskImageViewerProps) {
  return (
    <Modal open={open} onClose={onClose} title={task?.title ?? "Gambar"} size="lg">
      {task?.image && (
        <div className="flex max-h-[65vh] items-center justify-center overflow-hidden rounded-control border border-line bg-ink/5">
          <img src={task.image} alt={`Gambar untuk ${task.title}`} className="max-h-[65vh] w-full object-contain" />
        </div>
      )}
      <ModalActions>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </ModalActions>
    </Modal>
  );
}
