/**
 * Hero
 *
 * Words on the left, a living wall of print videos on the right, tilted in
 * space and running off the edge of the page (below the words on phones).
 * A few tiles play at a time; each one that wakes up is labelled with what
 * is being printed, and the headline's word changes to match it:
 * "Order flyers from shops near you", then mugs, banners, T-shirts…
 */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { EASE_OUT } from "../motion/Reveal";
import { CUSTOMER_APP_URL } from "../../config/links";
import { VideoChipWall } from "./VideoChipWall";
import type { ReelClip } from "./heroReel";

interface HeroSectionProps {
  country: CountryConfig;
}

// function listCities(country: CountryConfig) {
//   const names = country.cities.slice(0, 3).map((c) => c.name);
//   if (names.length <= 1) return names[0] ?? country.name;
//   return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
// }

const WIDE = "(min-width: 1280px)";

function useWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

/** The headline word that rolls over to whatever the wall is showing */
function SwapWord({ word, reduce }: { word: string; reduce: boolean }) {
  return (
    <span className="swap-word">
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { y: "125%" }}
          animate={reduce ? { opacity: 1 } : { y: "0%" }}
          exit={reduce ? { opacity: 0 } : { y: "-125%" }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroSection({ country }: HeroSectionProps) {
  const navigate = useNavigate();
  const reduce = Boolean(useReducedMotion());
  const wide = useWide();
  const roomy = typeof window !== "undefined" && window.innerWidth >= 640;
  const [word, setWord] = useState("prints");

  // Hold each word long enough to read before the next one rolls in
  const lastSwap = useRef(0);
  const onFeature = (clip: ReelClip) => {
    const now = performance.now();
    if (now - lastSwap.current < 2600 || clip.word === word) return;
    lastSwap.current = now;
    setWord(clip.word);
  };

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: EASE_OUT, delay },
      };

  const wall = (
    <motion.div
      className="chip-frame absolute inset-0"
      initial={reduce ? false : { opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, ease: EASE_OUT, delay: 0.3 }}
    >
      <VideoChipWall reduce={reduce} onFeature={onFeature} liveFrom={wide ? 0.34 : 0} columns={wide ? 7 : roomy ? 8 : 5} />
    </motion.div>
  );

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative xl:flex xl:min-h-[min(calc(100svh-4.5rem),54rem)] xl:items-center">
        {wide && <div className="absolute inset-y-0 right-0 w-[60%] 2xl:w-[62%]">{wall}</div>}

        <div className="shell relative z-10 pt-10 sm:pt-16 xl:py-28">
          <div className="max-w-[40rem] xl:max-w-[34rem] 2xl:max-w-[36rem]">
            <h1 className="type-display text-[clamp(2.75rem,11vw,4rem)] text-ink leading-[1.02] sm:text-[4.25rem] xl:text-[clamp(3.75rem,4.9vw,4.6rem)]">
              <motion.span {...fade(0.1)} className="block">
                Order
              </motion.span>
              <motion.span {...fade(0.2)} className="block">
                <SwapWord word={word} reduce={reduce} />
              </motion.span>
              <motion.span {...fade(0.3)} className="block text-balance sm:whitespace-nowrap">
                from shops near you
              </motion.span>
            </h1>

            <motion.p
              {...fade(0.5)}
              className="mt-7 max-w-[30rem] text-[1.125rem] leading-relaxed text-ink-muted sm:text-[1.1875rem]"
            >
              Upload your design, compare prices from verified print shops and get
              it delivered. Pay safely with mobile money or card.
            </motion.p>

            <motion.div {...fade(0.65)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={CUSTOMER_APP_URL} className="btn btn-ink w-full sm:w-auto">
                Start ordering
              </a>
              <button
                onClick={() => navigate(`/${country.locale}/vendors`)}
                className="btn btn-soft w-full sm:w-auto"
              >
                List your print shop
              </button>
            </motion.div>
          </div>
        </div>

        {!wide && <div className="relative mt-6 h-[28rem] sm:mt-10 sm:h-[36rem] lg:h-[40rem]">{wall}</div>}
      </div>

    </section>
  );
}
