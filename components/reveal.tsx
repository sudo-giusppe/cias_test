"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";

const softEase = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  blur = true,
  once = true,
}: RevealProps) {
  const reduce = useHydrationSafeReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduce
          ? false
          : { opacity: 0, y, filter: blur ? "blur(6px)" : "blur(0px)" }
      }
      whileInView={
        reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.65, delay, ease: softEase }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal className={className} delay={delay} y={14} blur>
      {children}
    </Reveal>
  );
}
