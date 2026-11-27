import { useState, type FormEvent } from "react";
import type { Folder } from "@/types";
import { Button } from "@/components/ui/Button";
import { Field, GroupLabel, TextArea, TextInput } from "@/components/ui/Field";
import { ImageField } from "@/components/ui/ImageField";
import { Modal, ModalActions } from "@/components/ui/Modal";

interface GoalFormModalProps {
  open: boolean;
  /** Kosong = membuat goal baru. */
  folder?: Folder;
  onClose: () => void;
  onSave: (name: string) => void;
}

export function GoalFormModal({ open, folder, onClose, onSave }: GoalFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={folder ? "Edit Goal" : "New Goal"}
      description={folder ? "Ubah nama, deskripsi, atau gambar sampul goal ini." : "Kelompokkan tugas-tugasmu dalam satu goal."}
    >
      <GoalForm folder={folder} onClose={onClose} onSave={onSave} />
    </Modal>
  );
}

function GoalForm({ folder, onClose, onSave }: Omit<GoalFormModalProps, "open">) {
  const [name, setName] = useState(folder?.name ?? "");
  const [description, setDescription] = useState(folder?.description ?? "");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Nama goal wajib diisi.");
      return;
    }
    onSave(name.trim());
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label="Nama goal" htmlFor="goal-name" error={error}>
        <TextInput
          id="goal-name"
          autoFocus
          value={name}
          maxLength={60}
          placeholder="mis. Olahraga"
          invalid={Boolean(error)}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError("");
          }}
        />
      </Field>
      <Field label="Deskripsi" htmlFor="goal-description" optional>
        <TextArea id="goal-description" value={description} maxLength={200} rows={3} placeholder="Tulis tujuan singkat goal ini" onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <div>
        <GroupLabel optional>Cover image</GroupLabel>
        <ImageField variant="cover" initialUrl={folder?.coverImage} />
      </div>
      <ModalActions>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">{folder ? "Save changes" : "Create Goal"}</Button>
      </ModalActions>
    </form>
  );
}
