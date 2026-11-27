import { cn } from "@/lib/cn";

/** Blok placeholder untuk loading state. Animasi denyut ikut dimatikan oleh prefers-reduced-motion. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-control bg-ink/10", className)} />;
}
