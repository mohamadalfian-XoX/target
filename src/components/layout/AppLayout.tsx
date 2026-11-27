import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./BottomNav";
import { MobileTopBar } from "./MobileTopBar";
import { Sidebar } from "./Sidebar";

/** Kerangka aplikasi: sidebar (desktop) / bottom nav (mobile). Konten fade-in ringan tiap pindah halaman. */
export function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <MobileTopBar />
      <main className="lg:pl-60">
        <div key={pathname} className="mx-auto w-full max-w-6xl animate-page-in px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
