/**
 * Hero on desktop: video grid
 *
 * Words on the left, a bento grid of print videos on the right. The grid's
 * large tile sets the headline's word ("Order flyers from shops near you",
 * then T-shirts…), underlined by a highlighter swipe. The grid drifts a
 * little as the page scrolls.
 */

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { EASE_OUT } from "../motion/Reveal";
import { CUSTOMER_APP_URL } from "../../config/links";
import { VideoGrid } from "./VideoGrid";
import type { ReelClip } from "./heroReel";
import type { HeroSectionProps } from "./HeroVideo";

/** The headline word that rolls over to whatever the wall is showing */
function SwapWord({ word, reduce }: { word: string; reduce: boolean }) {
  return (
    <span className="swap-word">
      <motion.span
        key={`mark-${word}`}
        aria-hidden
        className="swap-mark"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.35 }}
      />
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          className="relative col-start-1 row-start-1 whitespace-nowrap"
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

export function HeroWall({ country }: HeroSectionProps) {
  const navigate = useNavigate();
  const reduce = Boolean(useReducedMotion());
  // The grid's first feature is posters; start on its word so nothing swaps on load
  const [word, setWord] = useState("posters");
  const onFeature = (clip: ReelClip) => setWord(clip.word);

  // The grid drifts a little as the hero scrolls away
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "8%"]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: EASE_OUT, delay },
      };

  return (
    <section ref={section} className="relative overflow-hidden bg-white">
      {/* Two columns: the words at a fixed width, the grid in what's left, with room between */}
      <div className="shell grid min-h-[min(calc(100svh-4.5rem),58rem)] grid-cols-[minmax(0,34rem)_minmax(0,1fr)] items-center gap-[clamp(2.5rem,4vw,4.5rem)] py-12">
        <div className="relative z-10">
          <div>
            <motion.p {...fade(0)} className="mb-8 flex items-center gap-3 text-[0.9375rem] font-medium text-ink-muted">
              <span className="cmyk-bar" aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
              Print shops across {country.name}
            </motion.p>

            <h1 className="type-display text-[clamp(3.25rem,3.75vw,3.875rem)] leading-[1.02] text-ink">
              <motion.span {...fade(0.1)} className="block">
                Order
              </motion.span>
              <motion.span {...fade(0.2)} className="block">
                <SwapWord word={word} reduce={reduce} />
              </motion.span>
              <motion.span {...fade(0.3)} className="block text-balance">
                from shops near you
              </motion.span>
            </h1>

            <motion.p {...fade(0.5)} className="mt-7 max-w-[30rem] text-[1.1875rem] leading-relaxed text-ink-muted">
              Upload your design, compare prices from verified print shops and get
              it delivered. Pay safely with mobile money or card.
            </motion.p>

            <motion.div {...fade(0.65)} className="mt-9 flex gap-3">
              <a href={CUSTOMER_APP_URL} className="btn btn-ink group">
                Start ordering
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </a>
              <button onClick={() => navigate(`/${country.locale}/vendors`)} className="btn btn-soft">
                List your print shop
              </button>
            </motion.div>
          </div>
        </div>

        <motion.div style={{ y: drift }} className="h-[min(44rem,calc(100svh-9rem))] min-h-[32rem] py-3">
          <VideoGrid reduce={reduce} onFeature={onFeature} />
        </motion.div>
      </div>
    </section>
  );
}
