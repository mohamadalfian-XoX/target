import { useCallback, useRef, useState, type ReactNode } from "react";
import { ArrowUpDown, Check, ChevronDown, MoreHorizontal } from "lucide-react";
import { usePresence } from "@/hooks/usePresence";
import { useDismiss } from "@/hooks/useDismiss";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { IconButton } from "./IconButton";

interface MenuPanelProps {
  open: boolean;
  align?: "left" | "right";
  children: ReactNode;
}

/** Panel dropdown: fade + slide pendek (150 ms). */
function MenuPanel({ open, align = "right", children }: MenuPanelProps) {
  const { mounted, visible } = usePresence(open, 150);
  if (!mounted) return null;
  return (
    <div
      role="menu"
      className={cn(
        "absolute top-full z-30 mt-1.5 min-w-[11rem] rounded-card border border-line bg-surface p-1 shadow-lift transition duration-150 ease-soft",
        align === "right" ? "right-0" : "left-0",
        visible ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
      )}
    >
      {children}
    </div>
  );
}

const itemClass = (danger?: boolean) =>
  cn(
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-150 ease-soft focus-visible:bg-ink/5 focus-visible:outline-none",
    danger ? "text-danger hover:bg-danger/10" : "text-ink hover:bg-ink/5",
  );

export interface MenuAction {
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
  danger?: boolean;
}

/** Menu sekunder "⋯" untuk Edit/Delete agar tidak mendominasi kartu. */
export function ActionMenu({ actions, label = "Aksi lainnya", size = "md" }: { actions: MenuAction[]; label?: string; size?: "sm" | "md" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="relative">
      <IconButton label={label} size={size} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <MoreHorizontal className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
      </IconButton>
      <MenuPanel open={open}>
        {actions.map((a) => (
          <button
            key={a.label}
            type="button"
            role="menuitem"
            className={itemClass(a.danger)}
            onClick={() => {
              setOpen(false);
              a.onSelect();
            }}
          >
            {a.icon}
            {a.label}
          </button>
        ))}
      </MenuPanel>
    </div>
  );
}

interface SelectMenuProps<T extends string> {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  label?: string;
}

/** Dropdown pilihan (mis. sorting). */
export function SelectMenu<T extends string>({ value, options, onChange, label = "Urutkan" }: SelectMenuProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);
  const current = options.find((o) => o.value === value)?.label ?? "";

  return (
    <div ref={ref} className="relative">
      <Button
        variant="secondary"
        size="sm"
        aria-haspopup="menu"
        aria-expanded={open}
        icon={<ArrowUpDown className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} aria-hidden />}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="hidden text-muted sm:inline">{label}:</span>
        <span>{current}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-muted transition-transform duration-150 ease-soft", open && "rotate-180")} strokeWidth={1.75} aria-hidden />
      </Button>
      <MenuPanel open={open}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="menuitemradio"
            aria-checked={o.value === value}
            className={itemClass()}
            onClick={() => {
              setOpen(false);
              onChange(o.value);
            }}
          >
            <span className="flex-1">{o.label}</span>
            {o.value === value && <Check className="h-4 w-4 text-primary-ink" strokeWidth={1.75} aria-hidden />}
          </button>
        ))}
      </MenuPanel>
    </div>
  );
}
