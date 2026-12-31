"use client";

import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";

export function RallySpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const background = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(242, 201, 76, 0.16), transparent 72%)`;

  return (
    <motion.div
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      onPointerLeave={() => {
        mouseX.set(-300);
        mouseY.set(-300);
      }}
      className={`group relative h-full overflow-hidden rounded-[1.5rem] border border-line/70 bg-white/60 p-6 transition-colors duration-300 hover:border-moss/30 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
