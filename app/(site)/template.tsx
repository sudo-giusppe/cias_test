"use client";

import { motion } from "motion/react";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useHydrationSafeReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
