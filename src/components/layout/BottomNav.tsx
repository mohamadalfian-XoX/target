import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { bottomNav } from "./navItems";

/** Mobile: bottom navigation 5 item (satu pola navigasi, tanpa drawer). */
export function BottomNav() {
  return (
    <nav aria-label="Navigasi utama" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-5">
        {bottomNav.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "group flex flex-col items-center gap-1 pb-2 pt-2 text-[11px] font-medium transition-colors duration-150 ease-soft focus-visible:outline-none",
                    isActive ? "text-primary-ink" : "text-muted",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "flex h-7 w-12 items-center justify-center rounded-control transition-colors duration-150 ease-soft group-focus-visible:ring-2 group-focus-visible:ring-secondary",
                        isActive ? "bg-primary/10" : "group-hover:bg-ink/5",
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    {item.shortLabel}
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
