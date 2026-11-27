import { useState, type FormEvent } from "react";
import type { Folder, Task } from "@/types";
import { Button } from "@/components/ui/Button";
import { Field, GroupLabel, SelectInput, TextArea, TextInput } from "@/components/ui/Field";
import { ImageField } from "@/components/ui/ImageField";
import { Modal, ModalActions } from "@/components/ui/Modal";

interface TaskFormModalProps {
  open: boolean;
  /** Kosong = membuat tugas baru. */
  task?: Task;
  folders: Folder[];
  /** Bila diisi (halaman Folder Detail), pilihan goal disembunyikan. */
  fixedFolderId?: string;
  onClose: () => void;
  onSave: () => void;
}

export function TaskFormModal({ open, task, folders, fixedFolderId, onClose, onSave }: TaskFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={task ? "Edit Task" : "Add Task"}
      description={task ? "Ubah detail tugas ini." : "Tambahkan tugas baru ke dalam goal."}
    >
      <TaskForm task={task} folders={folders} fixedFolderId={fixedFolderId} onClose={onClose} onSave={onSave} />
    </Modal>
  );
}

function TaskForm({ task, folders, fixedFolderId, onClose, onSave }: Omit<TaskFormModalProps, "open">) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [folderId, setFolderId] = useState(task?.folderId ?? fixedFolderId ?? folders[0]?.id ?? "");
  const [targetDate, setTargetDate] = useState(task?.targetDate ?? "");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Judul tugas wajib diisi.");
      return;
    }
    onSave();
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label="Judul tugas" htmlFor="task-title" error={error}>
        <TextInput
          id="task-title"
          autoFocus
          value={title}
          maxLength={120}
          placeholder="mis. Lari 5 km"
          invalid={Boolean(error)}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
        />
      </Field>
      <Field label="Deskripsi" htmlFor="task-description" optional>
        <TextArea id="task-description" value={description} maxLength={300} rows={3} placeholder="Catatan singkat tentang tugas ini" onChange={(e) => setDescription(e.target.value)} />
      </Field>
      {!fixedFolderId && (
        <Field label="Goal" htmlFor="task-folder">
          <SelectInput id="task-folder" value={folderId} onChange={(e) => setFolderId(e.target.value)}>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </SelectInput>
        </Field>
      )}
      <Field label="Target tanggal" htmlFor="task-date" optional>
        <TextInput id="task-date" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
      </Field>
      <div>
        <GroupLabel optional>Gambar</GroupLabel>
        <ImageField initialUrl={task?.image} />
      </div>
      <ModalActions>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">{task ? "Save changes" : "Add Task"}</Button>
      </ModalActions>
    </form>
  );
}
