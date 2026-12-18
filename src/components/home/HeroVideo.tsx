/**
 * Hero on phones and tablets: background reel
 *
 * A full-bleed screen of print footage under the header. Clips play one
 * after another, crossfading with a slow zoom; the headline's word follows
 * the clip ("Order flyers from shops near you", then posters, T-shirts…).
 * Along the foot, a chapter bar: one track per clip, the playing one fills
 * while it runs, and any can be clicked to jump to it.
 *
 * Halftone dots and crop marks dress the footage as a press sheet. As the
 * page scrolls the footage grows a little and the words lift away.
 *
 * Only the playing clip and the next one load. Nothing advances while the
 * hero is off screen or the tab is hidden. With reduced motion or data saver
 * on, the screen shows a still and stays put until a chapter is picked.
 */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { EASE_OUT } from "../motion/Reveal";
import { CUSTOMER_APP_URL } from "../../config/links";
import { HERO_REEL, type ReelClip } from "./heroReel";

export interface HeroSectionProps {
  country: CountryConfig;
}

/** How long each clip holds the screen, in ms */
const HOLD = 7000;

const pick = (ids: string[]) => ids.map((id) => HERO_REEL.find((c) => c.id === id)!).filter(Boolean);
/** Landscape footage for wide screens */
const WIDE_REEL = pick(["flyers", "screen-printing", "colour-poster", "press-sheets", "menu-stand", "cup-print", "paper-stacks"]);
/** Portrait footage first on phones, so it fills the screen */
const TALL_REEL = pick(["banner-install", "laminator", "screen-printing", "mug-close", "flyers", "card-black-mug"]);

const PORTRAIT = "(max-width: 767px) and (orientation: portrait)";

function useMedia(query: string) {
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const change = () => setOn(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, [query]);
  return on;
}

function wantsStill(reduce: boolean) {
  if (reduce || typeof navigator === "undefined") return reduce;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

/** A bigger poster than the reel's thumbnails, for full screen */
const bigPoster = (clip: ReelClip) => clip.poster.replace("w=480", "w=1600");

/** The headline word that rolls over to whatever the screen is showing */
function SwapWord({ word, reduce }: { word: string; reduce: boolean }) {
  return (
    <span className="swap-word text-primary">
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { y: "110%" }}
          animate={reduce ? { opacity: 1 } : { y: "0%" }}
          exit={reduce ? { opacity: 0 } : { y: "-110%" }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ReelVideo({ clip, active, onPlaying }: { clip: ReelClip; active: boolean; onPlaying: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  // iOS only autoplays when the element is muted before it plays
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (active) v.play().catch(() => {});
    else v.pause();
  }, [active]);

  return (
    <video
      ref={ref}
      src={clip.src}
      poster={bigPoster(clip)}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      onPlaying={onPlaying}
      className="reel-video"
    />
  );
}

export function HeroVideo({ country }: HeroSectionProps) {
  const navigate = useNavigate();
  const reduce = Boolean(useReducedMotion());
  const portrait = useMedia(PORTRAIT);
  const reel = portrait ? TALL_REEL : WIDE_REEL;
  const [still] = useState(() => wantsStill(reduce));

  const [cur, setCur] = useState(0);
  const [round, setRound] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const clip = reel[cur % reel.length];
  const next = reel[(cur + 1) % reel.length];

  const go = (i: number) => {
    setCur(i);
    setRound((r) => r + 1);
  };
  const advance = () => go((cur + 1) % reel.length);

  // Hold still while the hero is off screen or the tab is hidden
  const section = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [tabShown, setTabShown] = useState(true);
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    const vis = () => setTabShown(!document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);
  const active = inView && tabShown;
  // The chapter runs only once its clip is actually playing
  const running = active && !still && playingId === clip.id;

  // The footage grows and the words lift away as the hero scrolls off
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const grow = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const sink = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const lift = useTransform(scrollYProgress, [0, 0.7], [0, reduce ? 0 : -60]);
  const dim = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
        initial: { opacity: 0, y: 28 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 1.1, ease: EASE_OUT, delay },
      };

  return (
    <section ref={section} className="relative bg-white px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate flex min-h-[min(calc(100svh-80px),58rem)] flex-col overflow-hidden rounded-[1.5rem] bg-ink text-white sm:rounded-[2rem] xl:min-h-[min(calc(100svh-84px),60rem)]">
        {/* The footage */}
        <motion.div
          className="absolute inset-0 -z-10"
          style={{ scale: grow, y: sink }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={`${clip.id}-${portrait}`}
              className="absolute inset-0 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            >
              {still ? (
                <img src={bigPoster(clip)} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <ReelVideo clip={clip} active={active} onPlaying={() => setPlayingId(clip.id)} />
              )}
            </motion.div>
          </AnimatePresence>
          {!still && next.id !== clip.id && (
            <video key={next.id} src={next.src} muted playsInline preload="auto" className="reel-preload" aria-hidden />
          )}
        </motion.div>

        <div aria-hidden className="reel-shade pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="reel-halftone pointer-events-none absolute inset-0 -z-10" />
        {(["tl", "tr", "bl", "br"] as const).map((at) => (
          <span key={at} data-at={at} aria-hidden className="crop-mark" />
        ))}

        {/* The words */}
        <motion.div
          style={{ y: lift, opacity: dim }}
          className="shell relative flex flex-1 flex-col justify-end pb-8 pt-28 sm:pb-14 sm:pt-40 xl:justify-center xl:pb-24 xl:pt-24"
        >
          <div className="max-w-[40rem] xl:max-w-[46rem]">
            <motion.p {...fade(0.2)} className="mb-4 flex items-center gap-3 text-[0.9375rem] font-medium text-white/75 sm:mb-8">
              <span className="cmyk-bar cmyk-bar--light" aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
              Print shops across {country.name}
            </motion.p>

            <h1 className="type-display text-[clamp(2.9rem,12vw,4.25rem)] leading-[1] sm:text-[5rem] xl:text-[clamp(4.75rem,6vw,6rem)]">
              <motion.span {...fade(0.3)} className="block">
                Order
              </motion.span>
              <motion.span {...fade(0.4)} className="block">
                <SwapWord word={clip.word} reduce={reduce} />
              </motion.span>
              <motion.span {...fade(0.5)} className="block text-balance sm:whitespace-nowrap">
                from shops near you
              </motion.span>
            </h1>

            <motion.p {...fade(0.7)} className="mt-5 max-w-[32rem] text-base leading-relaxed text-white/75 sm:mt-7 sm:text-[1.25rem]">
              Upload your design, compare prices from verified print shops and get
              it delivered. Pay safely with mobile money or card.
            </motion.p>

            <motion.div {...fade(0.85)} className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
              <a href={CUSTOMER_APP_URL} className="btn btn-yellow group w-full sm:w-auto">
                Start ordering
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </a>
              <button onClick={() => navigate(`/${country.locale}/vendors`)} className="btn btn-glass w-full sm:w-auto">
                List your print shop
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Chapters */}
        <motion.nav {...fade(1.1)} aria-label="Footage" className="shell relative pb-7 sm:pb-12">
          <p className="mb-3 flex items-baseline gap-2 text-[0.875rem] sm:hidden" aria-live="polite">
            <span className="font-semibold">{clip.tag}</span>
            <span className="text-white/60">{clip.detail}</span>
          </p>
          <ol className="flex gap-1.5 sm:gap-4">
            {reel.map((c, i) => {
              const on = i === cur % reel.length;
              const state = on ? (still ? "hold" : "on") : i < cur % reel.length ? "done" : "off";
              return (
                <li key={c.id} className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show ${c.tag}`}
                    aria-current={on || undefined}
                    className="block w-full py-2 text-left"
                  >
                    <span className="reel-track">
                      <span
                        key={on ? `${i}-${round}` : i}
                        className="reel-fill"
                        data-state={state}
                        style={on && !still ? { animationDuration: `${HOLD}ms`, animationPlayState: running ? "running" : "paused" } : undefined}
                        onAnimationEnd={on && !still ? advance : undefined}
                      />
                    </span>
                    <span className={`mt-3 hidden truncate text-[0.8125rem] transition-colors sm:block ${on ? "font-semibold text-white" : "font-medium text-white/50 hover:text-white/80"}`}>
                      {c.tag}
                      {on && <span className="font-normal text-white/60"> · {c.detail}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </motion.nav>
      </div>
    </section>
  );
}
