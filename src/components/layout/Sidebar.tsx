import { NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { mainNav, settingsNav, type NavItem } from "./navItems";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex h-10 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors duration-150 ease-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
    isActive ? "bg-primary/10 text-primary-ink" : "text-muted hover:bg-ink/5 hover:text-ink",
  );

function SidebarLink({ item }: { item: NavItem }) {
  const Icon = item.icon;
  return (
    <NavLink to={item.to} end={item.end} className={linkClass}>
      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
      {item.label}
    </NavLink>
  );
}

/** Desktop: logo di atas, navigasi di tengah, pengaturan di bawah (VDD bagian 4). */
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-surface lg:flex">
      <div className="flex h-16 items-center px-5">
        <Logo />
      </div>
      <nav aria-label="Navigasi utama" className="flex-1 space-y-1 px-3 py-2">
        {mainNav.map((item) => (
          <SidebarLink key={item.to} item={item} />
        ))}
      </nav>
      <div className="border-t border-line p-3">
        <SidebarLink item={settingsNav} />
      </div>
    </aside>
  );
}
