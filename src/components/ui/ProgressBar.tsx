import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface ProgressBarProps {
  value: number; // 0–100
  size?: "sm" | "md";
  label?: string;
  className?: string;
}

/** Lebar bergerak halus: saat tampil mengisi dari 0, saat nilai berubah bertransisi. */
export function ProgressBar({ value, size = "md", label = "Progress", className }: ProgressBarProps) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(value));
    return () => cancelAnimationFrame(id);
  }, [value]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={cn("w-full overflow-hidden rounded-full bg-line", size === "sm" ? "h-1.5" : "h-2", className)}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-250 ease-soft", value === 100 ? "bg-success" : "bg-primary")}
        style={{ width: `${shown}%` }}
      />
    </div>
  );
}
