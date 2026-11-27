import { useCallback, useMemo, useState, type ReactNode } from "react";
import type { Folder } from "@/types";
import { useToast } from "@/context/ToastContext";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { GoalFormModal } from "./GoalFormModal";

export interface GoalModalsApi {
  openCreate: () => void;
  openEdit: (folder: Folder) => void;
  askDelete: (folder: Folder) => void;
  move: (direction: "up" | "down") => void;
  /** Render sekali di halaman: berisi form dan dialog konfirmasi. */
  element: ReactNode;
}

const PREVIEW_NOTICE = "Phase 1 hanya pratinjau tampilan, data belum disimpan.";

/**
 * Mengatur form Goal dan konfirmasi hapus. Phase 1: aksi hanya menutup dialog dan menampilkan toast.
 * Phase 2 mengganti handler `onSave`/`onConfirm` dengan operasi CRUD sungguhan.
 */
export function useGoalModals(options: { onDeleted?: () => void } = {}): GoalModalsApi {
  const { toast } = useToast();
  const { onDeleted } = options;
  const [form, setForm] = useState<{ open: boolean; folder?: Folder }>({ open: false });
  const [del, setDel] = useState<{ open: boolean; folder?: Folder }>({ open: false });

  const openCreate = useCallback(() => setForm({ open: true }), []);
  const openEdit = useCallback((folder: Folder) => setForm({ open: true, folder }), []);
  const askDelete = useCallback((folder: Folder) => setDel({ open: true, folder }), []);
  const move = useCallback(() => toast(PREVIEW_NOTICE), [toast]);

  const element = (
    <>
      <GoalFormModal
        open={form.open}
        folder={form.folder}
        onClose={() => setForm((f) => ({ ...f, open: false }))}
        onSave={() => {
          setForm((f) => ({ ...f, open: false }));
          toast(PREVIEW_NOTICE);
        }}
      />
      <ConfirmDialog
        open={del.open}
        title="Hapus goal ini?"
        description={`“${del.folder?.name ?? ""}” beserta semua tugas dan gambar di dalamnya akan ikut dihapus dan tidak bisa dikembalikan.`}
        confirmLabel="Delete Goal"
        onClose={() => setDel((d) => ({ ...d, open: false }))}
        onConfirm={() => {
          setDel((d) => ({ ...d, open: false }));
          toast(PREVIEW_NOTICE);
          onDeleted?.();
        }}
      />
    </>
  );

  return useMemo(() => ({ openCreate, openEdit, askDelete, move, element }), [openCreate, openEdit, askDelete, move, element]);
}
