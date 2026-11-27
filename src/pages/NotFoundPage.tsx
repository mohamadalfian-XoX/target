import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { buttonStyles } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function NotFoundPage() {
  useDocumentTitle("Halaman tidak ditemukan");
  return (
    <EmptyState
      icon={<Compass className="h-6 w-6" strokeWidth={1.75} />}
      title="Halaman tidak ditemukan"
      description="Alamat yang kamu buka tidak ada. Kembali ke dashboard untuk melanjutkan."
      action={
        <Link to="/" className={buttonStyles("primary")}>
          Ke Dashboard
        </Link>
      }
    />
  );
}
