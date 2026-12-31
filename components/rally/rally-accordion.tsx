"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import type { RallyAccordionItem } from "@/lib/rally";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";

const softEase = [0.22, 1, 0.36, 1] as const;

export function RallyAccordion({
  items,
  idPrefix,
  defaultOpenId,
}: {
  items: RallyAccordionItem[];
  idPrefix: string;
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);
  const reduce = useHydrationSafeReducedMotion();

  return (
    <div className="divide-y divide-line/70 overflow-hidden rounded-[1.75rem] border border-line/70 bg-white/60 backdrop-blur">
      {items.map((item) => {
        const open = openId === item.id;
        const buttonId = `${idPrefix}-${item.id}-button`;
        const panelId = `${idPrefix}-${item.id}-panel`;

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenId(open ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-cream/35 sm:px-7"
            >
              <span className="font-display text-lg leading-snug font-normal tracking-[-0.01em] text-ink sm:text-xl">
                {item.title}
              </span>
              <motion.span
                className={`grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${
                  open
                    ? "border-forest bg-forest text-lime"
                    : "border-line/70 bg-white text-moss"
                }`}
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: reduce ? 0 : 0.25, ease: softEase }}
              >
                <Plus className="size-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.35,
                    ease: softEase,
                  }}
                  className="overflow-hidden"
                >
                  <ul className="space-y-2.5 px-5 pb-6 sm:px-7">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-[1.7] text-ink-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-leaf"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
