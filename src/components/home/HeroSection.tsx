/**
 * Hero
 *
 * Left: the press-registration headline and the waitlist form.
 * Right: a tall photo panel that steps through what you can order,
 * with a job ticket describing the product on screen.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type CountryConfig } from "../../config/countries";
import { PressHeadline } from "../brand/PressHeadline";
import { ControlStrip } from "../brand/ControlStrip";
import { WaitlistForm } from "./WaitlistForm";
import { PRODUCTS } from "./products";

interface HeroSectionProps {
  country: CountryConfig;
}

const SLIDE_MS = 5200;

function listCities(country: CountryConfig) {
  const names = country.cities.slice(0, 3).map((c) => c.name);
  if (names.length <= 1) return names[0] ?? country.name;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export function HeroSection({ country }: HeroSectionProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const product = PRODUCTS[index];
  const cities = listCities(country);

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(
      () => setIndex((i) => (i + 1) % PRODUCTS.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(t);
  }, [index, paused, reduce]);

  return (
    <section className="relative bg-white">
      <div className="shell grid grid-cols-1 gap-12 pb-14 pt-8 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-14">
        {/* Copy column */}
        <div className="flex flex-col lg:col-span-7 lg:pr-6">
          <PressHeadline
            lines={["Your print", "shop,", "delivered."]}
            className="text-[clamp(3.1rem,8.2vw,8.25rem)]"
          />

          <p className="type-lede mt-8 max-w-[34rem] sm:text-[1.3rem]">
            Upload a file, compare prices from verified print shops near you,
            and get your prints delivered across {cities}.
          </p>

          <div className="mt-10 max-w-xl">
            <p className="mb-4 flex items-center gap-2.5 text-[0.95rem] font-medium text-ink">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Opening soon in {country.name}. Get early access.
            </p>
            <WaitlistForm
              userType="customer"
              country={country.code}
              variant="hero"
            />
          </div>
        </div>

        {/* Photo panel */}
        <div className="lg:col-span-5">
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-stock sm:aspect-[5/4] lg:aspect-[4/5] lg:h-full lg:max-h-[46rem]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={product.id}
                src={product.image}
                alt={product.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {/* Job ticket */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-5 shadow-[0_20px_50px_-20px_rgba(20,26,38,0.5)] sm:inset-x-5 sm:bottom-5">
              <div className="flex items-start justify-between gap-4">
                <div aria-live="polite">
                  <p className="text-sm text-ink-muted">You can order</p>
                  <p className="type-title mt-1 text-[1.35rem]">{product.name}</p>
                  <p className="mt-1.5 text-[0.95rem] leading-snug text-ink-soft">
                    {product.specs[0].value}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-1.5" role="tablist" aria-label="Products">
                {PRODUCTS.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={p.name}
                    onClick={() => setIndex(i)}
                    className="group relative h-6 flex-1"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-stock-deep">
                      <span
                        key={`${p.id}-${i === index}-${paused}`}
                        className="block h-full origin-left rounded-full bg-ink"
                        style={{
                          transform:
                            i < index ? "scaleX(1)" : i === index && (reduce || paused) ? "scaleX(1)" : "scaleX(0)",
                          animation:
                            i === index && !reduce && !paused
                              ? `pd-progress ${SLIDE_MS}ms linear forwards`
                              : undefined,
                        }}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ControlStrip />

      <style>{`@keyframes pd-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  );
}
