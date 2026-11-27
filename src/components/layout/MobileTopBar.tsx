import { Logo } from "./Logo";

export function MobileTopBar() {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center border-b border-line bg-surface px-4 lg:hidden">
      <Logo />
    </header>
  );
}
