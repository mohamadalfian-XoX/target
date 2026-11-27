import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "./Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Data gagal dimuat",
  description = "Terjadi kendala saat memuat data. Periksa koneksi internetmu lalu coba lagi.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center rounded-card border border-line bg-surface px-6 py-14 text-center shadow-card">
      <span className="flex h-12 w-12 items-center justify-center rounded-card bg-danger/10 text-danger">
        <AlertTriangle className="h-6 w-6" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-4 text-base font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      {onRetry && (
        <Button className="mt-6" variant="secondary" icon={<RotateCcw className="h-4 w-4" strokeWidth={1.75} />} onClick={onRetry}>
          Coba lagi
        </Button>
      )}
    </div>
  );
}
