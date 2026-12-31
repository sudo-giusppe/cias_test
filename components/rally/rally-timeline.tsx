"use client";

import { motion } from "motion/react";
import { rallyMilestones } from "@/lib/rally";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";
import { Reveal } from "@/components/reveal";
import { RallyIcon } from "@/components/rally/rally-icon";

const softEase = [0.22, 1, 0.36, 1] as const;

export function RallyTimeline() {
  const reduce = useHydrationSafeReducedMotion();

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[1.1rem] w-px bg-line lg:hidden"
      >
        <motion.div
          className="h-full w-full origin-top bg-moss"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.1, ease: softEase }}
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute top-[1.1rem] right-0 left-0 hidden h-px bg-line lg:block"
      >
        <motion.div
          className="h-full w-full origin-left bg-moss"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: softEase }}
        />
      </div>

      <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
        {rallyMilestones.map((milestone, index) => (
          <li key={milestone.title} className="relative pl-14 lg:pt-14 lg:pl-0">
            <span
              className={`absolute top-0 left-0 z-10 grid size-9 place-items-center rounded-full border ${
                milestone.active
                  ? "border-lime-deep/50 bg-lime text-forest-deep shadow-[0_0_0_5px_rgba(242,201,76,0.18)]"
                  : "border-line/70 bg-white text-moss"
              }`}
            >
              <RallyIcon name={milestone.icon} className="size-4" />
            </span>

            <Reveal delay={index * 0.07} y={16} blur={false}>
              <article
                className={`h-full rounded-[1.5rem] border p-5 backdrop-blur sm:p-6 ${
                  milestone.active
                    ? "border-lime-deep/40 bg-white/80 shadow-soft"
                    : "border-line/70 bg-white/55"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-display text-2xl leading-none tracking-[-0.02em] text-ink">
                    {milestone.date}
                    {milestone.dateEnd && (
                      <span className="mt-1 block font-sans text-xs font-medium tracking-normal text-muted">
                        al {milestone.dateEnd}
                      </span>
                    )}
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ${
                      milestone.active
                        ? "bg-sage text-forest"
                        : "bg-cream text-muted"
                    }`}
                  >
                    {milestone.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg leading-snug font-normal text-ink">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-muted">
                  {milestone.description}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
