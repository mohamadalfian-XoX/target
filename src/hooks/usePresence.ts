import { useEffect, useState } from "react";

/**
 * Menjaga elemen tetap ter-mount selama animasi keluar berjalan.
 * `visible` dipakai untuk class transisi (opacity/scale), `mounted` untuk memutuskan render.
 */
export function usePresence(open: boolean, duration = 200) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return () => cancelAnimationFrame(id);
    }
    setVisible(false);
    const t = window.setTimeout(() => setMounted(false), duration);
    return () => window.clearTimeout(t);
  }, [open, duration]);

  return { mounted, visible };
}
