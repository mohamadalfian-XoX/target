import { useCallback, useState, type ReactNode } from "react";
import type { Folder, Task } from "@/types";
import { useToast } from "@/context/ToastContext";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { TaskFormModal } from "./TaskFormModal";
import { TaskImageViewer } from "./TaskImageViewer";

export interface TaskModalsApi {
  openCreate: () => void;
  openEdit: (task: Task) => void;
  askDelete: (task: Task) => void;
  openImage: (task: Task) => void;
  /** Render sekali di halaman: form, konfirmasi hapus, dan penampil gambar. */
  element: ReactNode;
}

const PREVIEW_NOTICE = "Phase 1 hanya pratinjau tampilan, data belum disimpan.";

/** Phase 1: aksi hanya menutup dialog dan menampilkan toast. Phase 2 menyambungkan CRUD sungguhan. */
export function useTaskModals(folders: Folder[], fixedFolderId?: string): TaskModalsApi {
  const { toast } = useToast();
  const [form, setForm] = useState<{ open: boolean; task?: Task }>({ open: false });
  const [del, setDel] = useState<{ open: boolean; task?: Task }>({ open: false });
  const [img, setImg] = useState<{ open: boolean; task?: Task }>({ open: false });

  const openCreate = useCallback(() => setForm({ open: true }), []);
  const openEdit = useCallback((task: Task) => setForm({ open: true, task }), []);
  const askDelete = useCallback((task: Task) => setDel({ open: true, task }), []);
  const openImage = useCallback((task: Task) => setImg({ open: true, task }), []);

  const element = (
    <>
      <TaskFormModal
        open={form.open}
        task={form.task}
        folders={folders}
        fixedFolderId={fixedFolderId}
        onClose={() => setForm((f) => ({ ...f, open: false }))}
        onSave={() => {
          setForm((f) => ({ ...f, open: false }));
          toast(PREVIEW_NOTICE);
        }}
      />
      <ConfirmDialog
        open={del.open}
        title="Hapus tugas ini?"
        description={`“${del.task?.title ?? ""}” akan dihapus beserta gambarnya dan tidak bisa dikembalikan.`}
        confirmLabel="Delete Task"
        onClose={() => setDel((d) => ({ ...d, open: false }))}
        onConfirm={() => {
          setDel((d) => ({ ...d, open: false }));
          toast(PREVIEW_NOTICE);
        }}
      />
      <TaskImageViewer open={img.open} task={img.task} onClose={() => setImg((i) => ({ ...i, open: false }))} />
    </>
  );

  return { openCreate, openEdit, askDelete, openImage, element };
}
