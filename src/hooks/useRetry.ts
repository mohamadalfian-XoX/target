import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** Tombol "Coba lagi" pada error state: memuat ulang halaman yang sama tanpa ?state=. */
export function useRetry() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(() => navigate(pathname, { replace: true }), [navigate, pathname]);
}
