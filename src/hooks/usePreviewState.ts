import { useSearchParams } from "react-router-dom";
import type { PreviewState } from "@/types";

/** Phase 1: meninjau state tampilan lewat URL, mis. /goals?state=empty | loading | error. */
export function usePreviewState(): PreviewState {
  const [params] = useSearchParams();
  const s = params.get("state");
  return s === "empty" || s === "loading" || s === "error" ? s : "ready";
}
