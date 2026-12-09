import { useEffect, useState } from "react";

const STORAGE_KEY = "kalpdrishya:reduce-motion";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === "true";
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
    localStorage.setItem(STORAGE_KEY, String(reduced));
  }, [reduced]);

  return { reduced, setReduced };
}
