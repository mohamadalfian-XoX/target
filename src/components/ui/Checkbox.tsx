import { cn } from "@/lib/cn";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Nama untuk pembaca layar, mis. judul tugas. */
  label: string;
}

/** Area sentuh 40 px; kotak tampil 20 px. Centang digambar singkat (stroke-dashoffset). */
export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="group -m-2.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
    >
      <span
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-md border-[1.5px] transition-colors duration-150 ease-soft",
          checked ? "border-success bg-success" : "border-line-strong bg-surface group-hover:border-success",
        )}
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-success-on" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path
            d="M3.5 8.5l3 3 6-7"
            style={{ strokeDasharray: 16, strokeDashoffset: checked ? 0 : 16, transition: "stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.2, 1)" }}
          />
        </svg>
      </span>
    </button>
  );
}
