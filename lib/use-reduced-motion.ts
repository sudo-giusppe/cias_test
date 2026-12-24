"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Returns false during SSR and the first client render so markup always matches.
 * After mount it reflects the user's prefers-reduced-motion setting.
 */
export function useHydrationSafeReducedMotion() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? Boolean(reduce) : false;
}
