"use client";

import { motion } from "motion/react";
import { Droplets, Leaf, Mountain, Recycle, Sun } from "lucide-react";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";

const nodes = [
  {
    label: "Economía circular",
    icon: Recycle,
    className: "left-3 top-8 sm:left-5 sm:top-10",
    delay: 0,
  },
  {
    label: "Energía",
    icon: Sun,
    className: "right-3 top-20 sm:right-5 sm:top-24",
    delay: 0.9,
  },
  {
    label: "Agua",
    icon: Droplets,
    className: "left-4 bottom-20 sm:left-6 sm:bottom-24",
    delay: 1.5,
  },
  {
    label: "Territorio",
    icon: Mountain,
    className: "right-4 bottom-8 sm:right-6 sm:bottom-10",
    delay: 0.4,
  },
];

export function RallyOrbit() {
  const reduce = useHydrationSafeReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[31rem] overflow-hidden rounded-[2rem] border border-forest/10 bg-forest-deep p-6 text-paper shadow-soft">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          maskImage:
            "radial-gradient(circle at 50% 50%, black 10%, transparent 76%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, black 10%, transparent 76%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-moss/40 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        className="absolute inset-[14%] rounded-full border border-dashed border-paper/20"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={
          reduce
            ? undefined
            : { duration: 46, repeat: Infinity, ease: "linear" }
        }
      >
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_24px_rgba(242,201,76,0.8)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute inset-[26%] rounded-full border border-paper/10"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={
          reduce
            ? undefined
            : { duration: 30, repeat: Infinity, ease: "linear" }
        }
      >
        <span className="absolute top-1/2 -right-1.5 size-2.5 -translate-y-1/2 rounded-full bg-leaf" />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-[37%] rounded-full border border-paper/10"
      />

      <div className="absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-paper/15 bg-forest/80 p-5 text-center shadow-[0_0_60px_-12px_rgba(242,201,76,0.4)] backdrop-blur sm:p-6">
        <span className="grid size-10 place-items-center rounded-full bg-lime text-forest-deep">
          <Leaf className="size-5" />
        </span>
        <p className="mt-3 text-2xs font-semibold tracking-[0.2em] text-lime uppercase">
          Rally
        </p>
        <p className="font-display text-2xl leading-none">2027</p>
      </div>

      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className={`absolute z-20 flex items-center gap-1.5 rounded-full border border-paper/15 bg-paper/10 px-2.5 py-1.5 text-[10px] font-semibold text-paper backdrop-blur-sm sm:text-xs ${node.className}`}
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={
            reduce
              ? undefined
              : {
                  duration: 5 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: node.delay,
                }
          }
        >
          <node.icon className="size-3.5 shrink-0 text-lime" />
          {node.label}
        </motion.div>
      ))}
    </div>
  );
}
