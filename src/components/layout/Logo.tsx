import { Target } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-control bg-primary text-white">
        <Target className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
      </span>
      <span className="text-[17px] font-semibold tracking-tight text-ink">Targetku</span>
    </div>
  );
}
