/**
 * Hero on desktop: video wall
 *
 * Words on the left, a living wall of print videos on the right, tilted in
 * space and running off the edge of the page.
 *
 * - On load the wall prints in: a yellow print head sweeps down it and the
 *   tiles appear behind it.
 * - A few tiles play at a time; each one that wakes up is labelled with what
 *   is being printed, the rest of the wall dims, and the headline's word
 *   changes to match it ("Order flyers from shops near you", then mugs…),
 *   underlined by a highlighter swipe.
 * - The wall leans toward the pointer, and drifts as you scroll.
 */

import { useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { EASE_OUT } from "../motion/Reveal";
import { CUSTOMER_APP_URL } from "../../config/links";
import { VideoChipWall } from "./VideoChipWall";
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
  const [word, setWord] = useState("prints");

  // Hold each word long enough to read before the next one rolls in
  const lastSwap = useRef(0);
  const onFeature = (clip: ReelClip) => {
    const now = performance.now();
    if (now - lastSwap.current < 2600 || clip.word === word) return;
    lastSwap.current = now;
    setWord(clip.word);
  };

  // The wall drifts and grows a little as the hero scrolls away
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const grow = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.1]);

  // …and leans toward the pointer
  const tilt = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const lean = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 2 - 1;
    const y = ((e.clientY - box.top) / box.height) * 2 - 1;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      tilt.current?.style.setProperty("--lean-x", `${(-y * 4).toFixed(2)}deg`);
      tilt.current?.style.setProperty("--lean-y", `${(x * 5).toFixed(2)}deg`);
    });
  };
  const settle = () => {
    cancelAnimationFrame(frame.current);
    tilt.current?.style.setProperty("--lean-x", "0deg");
    tilt.current?.style.setProperty("--lean-y", "0deg");
  };

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1, ease: EASE_OUT, delay },
      };

  return (
    <section ref={section} className="relative overflow-hidden bg-white" onPointerMove={lean} onPointerLeave={settle}>
      <div className="relative flex min-h-[min(calc(100svh-4.5rem),54rem)] items-center">
        <div className="absolute inset-y-0 right-0 w-[60%] 2xl:w-[62%]">
          <motion.div ref={tilt} className="chip-frame absolute inset-0" style={{ y: drift, scale: grow }}>
            <div className="chip-print absolute inset-0">
              <VideoChipWall reduce={reduce} onFeature={onFeature} liveFrom={0.34} columns={7} />
            </div>
            <span className="print-head" aria-hidden />
          </motion.div>
        </div>

        <div className="shell relative z-10 py-28">
          <div className="max-w-[34rem] 2xl:max-w-[36rem]">
            <motion.p {...fade(0)} className="mb-8 flex items-center gap-3 text-[0.9375rem] font-medium text-ink-muted">
              <span className="cmyk-bar" aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
              Print shops across {country.name}
            </motion.p>

            <h1 className="type-display text-[clamp(3.75rem,4.9vw,4.6rem)] leading-[1.02] text-ink">
              <motion.span {...fade(0.1)} className="block">
                Order
              </motion.span>
              <motion.span {...fade(0.2)} className="block">
                <SwapWord word={word} reduce={reduce} />
              </motion.span>
              <motion.span {...fade(0.3)} className="block whitespace-nowrap">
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
      </div>
    </section>
  );
}
