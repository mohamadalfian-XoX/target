import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Hover hanya mengubah border dan shadow, tanpa zoom. */
  interactive?: boolean;
}

export function Card({ interactive, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-surface shadow-card",
        interactive && "transition duration-200 ease-soft hover:border-line-strong hover:shadow-lift",
        className,
      )}
      {...rest}
    />
  );
}
