import { useState } from "react";
import { Download, Moon, RotateCcw, Sun, Upload } from "lucide-react";
import type { ThemeMode } from "@/types";
import { mockFolders, mockTasks } from "@/data/mockData";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { PageHeader } from "@/components/layout/PageHeader";
import { SettingsRow, SettingsSection } from "@/components/settings/SettingsSection";
import { ImportModal } from "@/components/settings/ImportModal";

const summary = {
  goals: mockFolders.length,
  tasks: mockTasks.length,
  images: mockFolders.filter((f) => f.coverImage).length + mockTasks.filter((t) => t.image).length,
};

export default function SettingsPage() {
  useDocumentTitle("Settings");
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [importOpen, setImportOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  return (
    <>
      <PageHeader title="Settings" description="Atur tampilan dan kelola data backup-mu." />

      <div className="mx-auto max-w-3xl space-y-6 lg:mx-0">
        <SettingsSection title="Appearance">
          <SettingsRow title="Theme" description="Pilih tampilan terang atau gelap. Pilihanmu diingat di browser ini.">
            <SegmentedControl<ThemeMode>
              ariaLabel="Pilih tema"
              value={theme}
              onChange={setTheme}
              options={[
                { value: "light", label: "Light", icon: <Sun className="h-3.5 w-3.5" strokeWidth={1.75} /> },
                { value: "dark", label: "Dark", icon: <Moon className="h-3.5 w-3.5" strokeWidth={1.75} /> },
              ]}
            />
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="Backup & Restore" description="Pindahkan atau amankan datamu dalam satu file JSON.">
          <div className="px-5 py-4 sm:px-6">
            <Alert title="Data anonim terikat pada browser ini">
              Targetku tidak memakai akun. Datamu tersimpan secara anonim di browser/perangkat ini dan tidak otomatis tersinkron ke perangkat lain. Gunakan Export lalu Import untuk memindahkannya.
            </Alert>
          </div>
          <SettingsRow title="Export data" description="Unduh semua goal, tugas, status, tanggal, dan gambar sebagai file JSON.">
            <Button variant="secondary" icon={<Download className="h-4 w-4" strokeWidth={1.75} />} onClick={() => toast("Export backup tersedia di Phase 4.")}>
              Export JSON
            </Button>
          </SettingsRow>
          <SettingsRow title="Import data" description="Pulihkan dari file backup. Kamu bisa memilih replace atau merge setelah melihat ringkasannya.">
            <Button variant="secondary" icon={<Upload className="h-4 w-4" strokeWidth={1.75} />} onClick={() => setImportOpen(true)}>
              Import JSON
            </Button>
          </SettingsRow>
        </SettingsSection>

        <SettingsSection title="Danger Zone">
          <SettingsRow title="Reset semua data" description="Menghapus seluruh goal, tugas, dan gambar dari browser ini secara permanen.">
            <Button variant="secondary" className="border-danger/40 text-danger hover:bg-danger/10" icon={<RotateCcw className="h-4 w-4" strokeWidth={1.75} />} onClick={() => setResetOpen(true)}>
              Reset Data
            </Button>
          </SettingsRow>
        </SettingsSection>
      </div>

      <ImportModal
        open={importOpen}
        summary={summary}
        onClose={() => setImportOpen(false)}
        onImport={() => {
          setImportOpen(false);
          toast("Phase 1 hanya pratinjau tampilan, data belum diimpor.");
        }}
      />
      <ConfirmDialog
        open={resetOpen}
        title="Reset semua data?"
        description="Semua goal, tugas, dan gambar akan dihapus permanen dari browser ini. Pertimbangkan untuk melakukan Export dulu."
        confirmLabel="Reset Data"
        onClose={() => setResetOpen(false)}
        onConfirm={() => {
          setResetOpen(false);
          toast("Phase 1 hanya pratinjau tampilan, data belum direset.");
        }}
      />
    </>
  );
}
