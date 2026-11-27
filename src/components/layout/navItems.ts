import { CheckCircle2, FolderOpen, LayoutDashboard, ListChecks, Settings, type LucideIcon } from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  /** Label ringkas untuk bottom navigation di layar sempit. */
  shortLabel: string;
  icon: LucideIcon;
  end?: boolean;
}

/** Navigasi utama (PRD 4.6). Settings dipisah karena diletakkan di bagian bawah sidebar. */
export const mainNav: NavItem[] = [
  { to: "/", label: "Dashboard", shortLabel: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/goals", label: "My Goals", shortLabel: "Goals", icon: FolderOpen },
  { to: "/tasks", label: "All Tasks", shortLabel: "Tasks", icon: ListChecks },
  { to: "/completed", label: "Completed Tasks", shortLabel: "Completed", icon: CheckCircle2 },
];

export const settingsNav: NavItem = { to: "/settings", label: "Settings", shortLabel: "Settings", icon: Settings };

export const bottomNav: NavItem[] = [...mainNav, settingsNav];
