/**
 * What we print
 *
 * Bolt-style product picker: the list on the left switches the photo and
 * spec sheet on the right.
 */

import { Reveal } from "../motion/Reveal";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "./products";

export function ServicesPicker() {
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];

  return (
    <section id="services" className="scroll-mt-20 bg-white py-24 lg:py-32">
      <div className="shell">
        <Reveal className="max-w-3xl">
          <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
            If a print shop can make it, you can order it here
          </h2>
          <p className="type-lede mt-6 max-w-2xl">
            Pick what you need, upload your file and choose between shops by
            price, distance and reviews.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Product list */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Print products"
              className="flex gap-2 overflow-x-auto pb-2 scrollbar-none lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {PRODUCTS.map((p, i) => {
                const selected = i === active;
                return (
                  <button
                    key={p.id}
                    role="tab"
                    id={`tab-${p.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${p.id}`}
                    onClick={() => setActive(i)}
                    className={`group flex-shrink-0 text-left transition-colors
                      rounded-full px-5 py-3 text-[0.95rem] font-semibold lg:rounded-none lg:border-t lg:border-stock-deep lg:px-0 lg:py-7 lg:last:border-b
                      ${selected ? "bg-ink text-white lg:bg-transparent lg:text-ink" : "bg-stock text-ink-soft lg:bg-transparent lg:text-ink-muted hover:text-ink"}`}
                  >
                    <span className="flex items-center justify-between gap-6">
                      <span className="lg:type-title lg:text-[1.9rem]">{p.name}</span>
                      <ArrowUpRight
                        className={`hidden h-7 w-7 flex-shrink-0 transition-transform lg:block ${
                          selected ? "rotate-45 text-ink" : "text-stock-deep group-hover:text-ink-muted"
                        }`}
                      />
                    </span>
                    <AnimatePresence initial={false}>
                      {selected && (
                        <motion.span
                          className="hidden overflow-hidden lg:block"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <span className="block max-w-md pt-3 text-base font-normal leading-relaxed text-ink-muted">
                            {p.summary}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo + spec sheet */}
          <div
            className="lg:col-span-7"
            role="tabpanel"
            id={`panel-${product.id}`}
            aria-labelledby={`tab-${product.id}`}
          >
            <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] bg-stock">
              <AnimatePresence initial={false}>
                <motion.img
                  key={product.id}
                  src={product.detailImage}
                  alt={product.detailAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                />
              </AnimatePresence>
            </div>
            <p className="mt-6 text-base leading-relaxed text-ink-muted lg:hidden">
              {product.summary}
            </p>
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2">
              {product.specs.map((s) => (
                <div
                  key={s.label}
                  className="border-t border-stock-deep py-4 sm:odd:pr-6"
                >
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="mt-1 font-semibold text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
