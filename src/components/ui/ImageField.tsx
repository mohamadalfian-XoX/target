import { useEffect, useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";

interface ImageFieldProps {
  /** Gambar yang sudah ada (mis. dari mock data). */
  initialUrl?: string;
  variant?: "cover" | "thumb";
}

/**
 * Preview + Replace + Remove (VDD "Task Image").
 * Phase 1: hanya pratinjau lokal. Validasi tipe/ukuran dan kompresi Canvas hadir di Phase 2.
 */
export function ImageField({ initialUrl, variant = "thumb" }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrl = useRef<string | null>(null);
  const [url, setUrl] = useState<string | undefined>(initialUrl);

  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
  }, []);

  const pick = () => inputRef.current?.click();

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = URL.createObjectURL(file);
    setUrl(objectUrl.current);
  };

  const remove = () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = null;
    setUrl(undefined);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      {url ? (
        <div className="flex items-start gap-3">
          <img
            src={url}
            alt="Pratinjau gambar"
            className={cn("rounded-control border border-line object-cover", variant === "cover" ? "aspect-[16/10] w-40" : "h-20 w-20")}
          />
          <div className="flex flex-col items-start gap-1.5">
            <Button size="sm" variant="secondary" icon={<RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} />} onClick={pick}>
              Replace
            </Button>
            <Button size="sm" variant="ghost" icon={<Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />} onClick={remove}>
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <Button size="sm" variant="secondary" icon={<ImagePlus className="h-4 w-4" strokeWidth={1.75} />} onClick={pick}>
          Add image
        </Button>
      )}
      <p className="mt-2 text-xs text-muted">JPG, PNG, atau WebP. Gambar dikompres otomatis di browser (maks. 500 KB).</p>
    </div>
  );
}
