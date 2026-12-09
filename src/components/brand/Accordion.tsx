/**
 * Accordion: question rows with a plus that turns into a close mark.
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

interface AccordionProps {
  items: { q: string; a: string }[];
  idPrefix: string;
  defaultOpen?: number | null;
}

export function Accordion({ items, idPrefix, defaultOpen = 0 }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `${idPrefix}-${i}`;
        return (
          <div key={id} className="border-t border-stock-deep last:border-b">
            <h3>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${id}-answer`}
                className="flex w-full items-center justify-between gap-8 py-6 text-left"
              >
                <span className="type-title text-[1.2rem] sm:text-[1.35rem]">
                  {item.q}
                </span>
                <span
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? "bg-ink text-white" : "bg-stock text-ink"
                  }`}
                >
                  <Plus
                    className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-answer`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pr-14 text-[1.05rem] leading-relaxed text-ink-muted">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
