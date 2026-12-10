/**
 * Hero
 *
 * A Bolt-style hero panel. Left: the press-registration headline and an
 * order card ("What do you need printed?") holding the waitlist form.
 * Right: the product photo, which changes with a print-head wipe each time
 * the product changes, plus a job ticket and an escrow note.
 * The press control strip runs along the bottom edge of the panel.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, ShieldCheck, Truck } from "lucide-react";
import { type CountryConfig } from "../../config/countries";
import { PressHeadline } from "../brand/PressHeadline";
import { ControlStrip } from "../brand/ControlStrip";
import { WaitlistForm } from "./WaitlistForm";
import { PRODUCTS } from "./products";

interface HeroSectionProps {
  country: CountryConfig;
}

const SLIDE_MS = 5600;
const WIPE_S = 1.05;
const WIPE_EASE = [0.65, 0, 0.35, 1] as const;

function listCities(country: CountryConfig) {
  const names = country.cities.slice(0, 3).map((c) => c.name);
  if (names.length <= 1) return names[0] ?? country.name;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

const TRUST = [
  { Icon: ShieldCheck, label: "Escrow-protected payments" },
  { Icon: BadgeCheck, label: "Verified print shops" },
  { Icon: Truck, label: "Delivered to your door" },
];

export function HeroSection({ country }: HeroSectionProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  // Auto-advance until the visitor picks a product themselves
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const product = PRODUCTS[index];
  const cities = listCities(country);
  const running = auto && !hovering && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(
      () => setIndex((i) => (i + 1) % PRODUCTS.length),
      SLIDE_MS,
    );
    return () => window.clearTimeout(t);
  }, [index, running]);

  const pick = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  return (
    <section className="bg-white pb-6 pt-3 sm:pt-4 lg:pb-10">
      <div className="shell">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-stock lg:rounded-[40px]">
          {/* Halftone screen, fading in from the right edge */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-80"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(20,26,38,0.16) 1.1px, transparent 1.6px)",
              backgroundSize: "14px 14px",
              WebkitMaskImage:
                "radial-gradient(120% 90% at 100% 0%, #000 0%, transparent 62%)",
              maskImage:
                "radial-gradient(120% 90% at 100% 0%, #000 0%, transparent 62%)",
            }}
          />

          <div className="grid grid-cols-1 gap-10 px-5 pb-10 pt-10 sm:px-10 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:pb-12 lg:pt-12">
            {/* Copy + order card */}
            <div className="flex flex-col lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 self-start rounded-full bg-white px-4 py-2 text-[0.9rem] font-medium text-ink shadow-[0_1px_0_#DFE2E6]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Launching in {cities}
              </p>

              <PressHeadline
                lines={["Order prints", "from shops", "near you."]}
                className="mt-6 text-[clamp(2.15rem,5.1vw,5.6rem)]"
              />

              <p className="type-lede mt-5 max-w-[33rem] sm:text-[1.2rem]">
                Upload your file, compare prices from verified print shops and
                get it delivered. The shop only gets paid once you're happy
                with the job.
              </p>

              {/* Order card */}
              <div className="mt-7 max-w-[38rem] rounded-[24px] bg-white p-5 shadow-[0_30px_60px_-35px_rgba(20,26,38,0.45)] sm:p-6">
                <p id="hero-product-label" className="font-semibold text-ink">
                  What do you need printed?
                </p>
                <div
                  role="radiogroup"
                  aria-labelledby="hero-product-label"
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {PRODUCTS.map((p, i) => {
                    const on = i === index;
                    return (
                      <button
                        key={p.id}
                        role="radio"
                        aria-checked={on}
                        onClick={() => pick(i)}
                        className={`rounded-full px-4 py-2 text-[0.925rem] font-medium transition-colors ${
                          on
                            ? "bg-ink text-white"
                            : "bg-stock text-ink-soft hover:bg-stock-deep hover:text-ink"
                        }`}
                      >
                        {p.short}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-5 border-t border-stock pt-5">
                  <WaitlistForm
                    userType="customer"
                    country={country.code}
                    variant="hero"
                  />
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {TRUST.map(({ Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 text-[0.925rem] font-medium text-ink-soft"
                  >
                    <Icon className="h-[18px] w-[18px] text-ink" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Photo */}
            <div className="lg:col-span-5">
              <div
                className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[36rem]"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-ink">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={product.id}
                      className="absolute inset-0"
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { clipPath: "inset(0% 100% 0% 0%)", zIndex: 2 }
                      }
                      animate={
                        reduce
                          ? { opacity: 1 }
                          : { clipPath: "inset(0% 0% 0% 0%)", zIndex: 2 }
                      }
                      exit={{
                        zIndex: 1,
                        opacity: reduce ? 0 : 1,
                        transition: { duration: reduce ? 0.3 : 0, delay: reduce ? 0 : WIPE_S },
                      }}
                      transition={{ duration: reduce ? 0.3 : WIPE_S, ease: WIPE_EASE }}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Print head: a bright bar riding the edge of the wipe */}
                  {!reduce && (
                    <motion.div
                      key={`head-${product.id}`}
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 z-[3] w-[3px] bg-primary shadow-[0_0_24px_6px_rgba(251,189,35,0.55)]"
                      initial={{ left: "0%", opacity: index === 0 && auto ? 0 : 1 }}
                      animate={{ left: "100%", opacity: [1, 1, 0] }}
                      transition={{
                        left: { duration: WIPE_S, ease: WIPE_EASE },
                        opacity: { duration: WIPE_S, times: [0, 0.85, 1] },
                      }}
                    />
                  )}

                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-ink/40 via-transparent to-transparent"
                  />
                </div>

                {/* Escrow note */}
                <div className="absolute right-4 top-4 z-10 flex max-w-[15.5rem] items-start gap-3 rounded-2xl bg-white/95 p-3.5 pr-4 shadow-[0_18px_40px_-20px_rgba(20,26,38,0.55)] backdrop-blur sm:right-5 sm:top-5 lg:-right-4 lg:top-10">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <ShieldCheck className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-[0.85rem] leading-snug text-ink-muted">
                    <span className="block font-semibold text-ink">Payment held safely</span>
                    Released when you approve your prints
                  </span>
                </div>

                {/* Job ticket */}
                <div className="absolute inset-x-4 bottom-4 z-10 rounded-[20px] bg-white p-5 shadow-[0_24px_50px_-24px_rgba(20,26,38,0.6)] sm:inset-x-5 sm:bottom-5 lg:-left-8 lg:right-10">
                  <div aria-live="polite">
                    <p className="text-sm text-ink-muted">You can order</p>
                    <p className="type-title mt-1 text-[1.3rem]">{product.name}</p>
                    <p className="mt-1.5 text-[0.95rem] leading-snug text-ink-soft">
                      {product.specs[0].value}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-1.5" aria-hidden>
                    {PRODUCTS.map((p, i) => (
                      <span
                        key={p.id}
                        className="h-1 flex-1 overflow-hidden rounded-full bg-stock-deep"
                      >
                        <span
                          key={`${p.id}-${index}-${running}`}
                          className="block h-full origin-left rounded-full bg-ink"
                          style={{
                            transform:
                              i < index || (i === index && !running) ? "scaleX(1)" : "scaleX(0)",
                            animation:
                              i === index && running
                                ? `pd-progress ${SLIDE_MS}ms linear forwards`
                                : undefined,
                          }}
                        />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ControlStrip />
        </div>
      </div>

      <style>{`@keyframes pd-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  );
}
