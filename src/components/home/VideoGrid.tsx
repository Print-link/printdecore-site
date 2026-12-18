/**
 * Video grid (desktop hero)
 *
 * A bento of seven video tiles: one large feature, one tall, one wide and
 * four small, framed by crop marks like a contact sheet. On load the tiles
 * wipe in one after another.
 *
 * Every small tile belongs to one category (T-shirts, banners, documents,
 * mugs, towels, posters & flyers) and only ever shows that category's clips,
 * swapping to the next one now and then, one tile at a time. The large tile
 * walks the categories; the hero puts the category's word in its headline
 * (`onFeature`) on the same beat, and a bar runs until the next change. The
 * large tile never shows the clip its category's small tile is showing.
 *
 * Hovering a small tile moves it into the big spot, still playing, and the
 * big tile slides into the space it left; the rest of the grid stays put.
 * The tile keeps its clip while it is there, and the grid goes back to its
 * usual layout when the pointer leaves the grid.
 *
 * Nothing changes while the grid is off screen or the tab is hidden. With
 * reduced motion or data saver on, the tiles show stills and stay put.
 */

import { useEffect, useReducer, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FEATURE_ORDER, HERO_CATEGORIES, type HeroCategory, type HeroClip } from "./heroCategories";

/** How long each category holds the large tile, in ms */
const HOLD = 5500;

/** How often one of the small tiles swaps its clip, in ms */
const SWAP = 2200;

type Slot = "feature" | "a" | "b" | "tall" | "c" | "d" | "wide";
const SLOTS: Slot[] = ["feature", "a", "tall", "b", "c", "d", "wide"];

type SmallSlot = Exclude<Slot, "feature">;
const SMALL_SLOTS: SmallSlot[] = ["a", "tall", "b", "c", "d", "wide"];

/** Each small tile's category, in SMALL_SLOTS order */
const SMALL_CATEGORIES: HeroCategory[] = (["mugs", "tshirts", "towels", "documents", "posters", "banners"] as const).map(
  (id) => HERO_CATEGORIES[id],
);

/** How long a hover swap takes to settle, in ms; other hovers wait for it */
const SHIFT_MS = 600;

/** The order the small tiles swap in, scattered so neighbours rarely go together */
const SWAP_ORDER = [5, 0, 3, 1, 4, 2];

interface GridState {
  /** How many times the large tile has changed */
  at: number;
  /** The large tile's clip, an index into its category's clips */
  feature: number;
  /** Each small tile's clip, an index into its category's clips */
  small: number[];
  /** How many small-tile swaps so far */
  swaps: number;
  /** Per category, where the search for its next clip starts */
  next: Record<string, number>;
}

type GridAction = { type: "feature" } | { type: "swap"; hold: number };

const featureAt = (at: number) => FEATURE_ORDER[at % FEATURE_ORDER.length];
const slotOf = (category: HeroCategory) => SMALL_CATEGORIES.indexOf(category);

/** The category's next clip that isn't one of `taken` */
function take(state: GridState, category: HeroCategory, taken: number[]) {
  const count = category.clips.length;
  const from = state.next[category.id] ?? 0;
  for (let i = 0; i < count; i++) {
    const clip = (from + i) % count;
    if (!taken.includes(clip)) return { clip, next: { ...state.next, [category.id]: clip + 1 } };
  }
  return { clip: from % count, next: state.next };
}

function initial(): GridState {
  const state: GridState = { at: 0, feature: 0, small: SMALL_CATEGORIES.map(() => 0), swaps: 0, next: {} };
  for (const c of SMALL_CATEGORIES) state.next[c.id] = 1;
  const first = take(state, featureAt(0), [state.small[slotOf(featureAt(0))]]);
  return { ...state, feature: first.clip, next: first.next };
}

function grid(state: GridState, action: GridAction): GridState {
  if (action.type === "feature") {
    const at = state.at + 1;
    const category = featureAt(at);
    const pick = take(state, category, [state.small[slotOf(category)]]);
    return { ...state, at, feature: pick.clip, next: pick.next };
  }

  const slot = SWAP_ORDER[state.swaps % SWAP_ORDER.length];
  // A tile under the pointer keeps its clip
  if (slot === action.hold) return { ...state, swaps: state.swaps + 1 };
  const category = SMALL_CATEGORIES[slot];
  const taken = [state.small[slot]];
  if (featureAt(state.at) === category) taken.push(state.feature);
  const pick = take(state, category, taken);
  const small = [...state.small];
  small[slot] = pick.clip;
  return { ...state, small, swaps: state.swaps + 1, next: pick.next };
}

function wantsStill(reduce: boolean) {
  if (reduce || typeof navigator === "undefined") return reduce;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

interface VideoGridProps {
  reduce: boolean;
  /** Called with each category the large tile changes to */
  onFeature?: (category: HeroCategory) => void;
}

export function VideoGrid({ reduce, onFeature }: VideoGridProps) {
  const root = useRef<HTMLDivElement>(null);
  const [still] = useState(() => wantsStill(reduce));
  const [state, dispatch] = useReducer(grid, undefined, initial);
  const [active, setActive] = useState(true);
  const featured = featureAt(state.at);

  // The small tile in the big spot because the pointer is on it
  const [big, setBig] = useState<SmallSlot | null>(null);
  const hovered = useRef(-1);
  useEffect(() => {
    hovered.current = big ? SMALL_SLOTS.indexOf(big) : -1;
  }, [big]);

  // Tiles slide under a still pointer while they move, so ignore hovers until they settle
  const moving = useRef(false);
  const shift = (to: SmallSlot | null, force = false) => {
    if (to === big || (moving.current && !force)) return;
    moving.current = true;
    window.setTimeout(() => (moving.current = false), SHIFT_MS);
    setBig(to);
  };

  const feature = useRef(onFeature);
  useEffect(() => {
    feature.current = onFeature;
  });

  // Hold still while off screen or in a hidden tab
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let inView = true;
    const sync = () => setActive(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    }, { threshold: 0.05 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // The large tile moves on when its bar fills
  const next = () => dispatch({ type: "feature" });

  // In between, the small tiles swap one at a time
  useEffect(() => {
    if (!active || still) return;
    const t = window.setInterval(() => dispatch({ type: "swap", hold: hovered.current }), SWAP);
    return () => window.clearInterval(t);
  }, [active, still]);

  // The headline changes with the large tile, on the same beat
  useEffect(() => {
    feature.current?.(featured);
  }, [featured]);

  return (
    <div ref={root} className="vgrid" onMouseLeave={() => shift(null, true)}>
      {SLOTS.map((slot, i) => {
        const small = slot === "feature" ? -1 : SMALL_SLOTS.indexOf(slot);
        const category = small < 0 ? featured : SMALL_CATEGORIES[small];
        const clip = category.clips[small < 0 ? state.feature : state.small[small]];
        // The hovered tile takes the big spot and the big tile takes its place
        const area = slot === big ? "feature" : slot === "feature" && big ? big : slot;
        return (
          <Tile
            key={slot}
            slot={slot}
            area={area}
            category={category}
            clip={clip}
            index={i}
            still={still}
            active={active}
            onHover={small < 0 ? undefined : () => shift(slot as SmallSlot)}
            hold={small < 0 && !still ? { round: state.at, ms: HOLD, running: active, onDone: next } : undefined}
          />
        );
      })}
      {(["tl", "tr", "bl", "br"] as const).map((corner) => (
        <span key={corner} data-at={corner} aria-hidden className="vgrid-mark" />
      ))}
    </div>
  );
}

interface Layer {
  clip: HeroClip;
  key: number;
}

function Tile({
  slot,
  area,
  category,
  clip,
  index,
  still,
  active,
  onHover,
  hold,
}: {
  slot: Slot;
  area: string;
  category: HeroCategory;
  clip: HeroClip;
  index: number;
  still: boolean;
  active: boolean;
  onHover?: () => void;
  hold?: { round: number; ms: number; running: boolean; onDone: () => void };
}) {
  // The clip on show, plus the one it is wiping over while it comes in
  const [layers, setLayers] = useState<Layer[]>([{ clip, key: 0 }]);
  const top = layers[layers.length - 1];
  if (top.clip !== clip) setLayers((l) => [...l.slice(-1), { clip, key: top.key + 1 }]);

  // Drop the old clip once the new one has covered it
  useEffect(() => {
    if (layers.length < 2) return;
    const t = window.setTimeout(() => setLayers((l) => l.slice(-1)), 800);
    return () => window.clearTimeout(t);
  }, [layers]);

  const intro = `${0.1 + index * 0.09}s`;

  return (
    <motion.figure
      layout
      transition={{ layout: { duration: SHIFT_MS / 1000, ease: [0.22, 1, 0.36, 1] } }}
      className="vgrid-tile"
      data-slot={slot}
      data-big={area === "feature" || undefined}
      style={{ gridArea: area }}
      aria-label={clip.label}
      onMouseEnter={onHover}
    >
      {layers.map((l) => (
        <div
          key={l.key}
          className="vgrid-layer"
          data-enter={l.key > 0 || undefined}
          data-intro={l.key === 0 || undefined}
          style={l.key === 0 ? { animationDelay: intro } : undefined}
        >
          {still ? <img src={l.clip.poster} alt="" className="vgrid-media" /> : <TileVideo clip={l.clip} active={active} />}
        </div>
      ))}
      <span key={top.key} className="vgrid-head" aria-hidden style={top.key === 0 ? { animationDelay: intro } : undefined} />

      <figcaption className="vgrid-label">
        <span className="chip-dot" />
        <span className="font-semibold text-ink">{category.tag}</span>
        <span className="vgrid-detail text-ink-muted">{category.detail}</span>
      </figcaption>

      {hold && (
        <span className="vgrid-timer" aria-hidden>
          <span
            key={hold.round}
            style={{ animationDuration: `${hold.ms}ms`, animationPlayState: hold.running ? "running" : "paused" }}
            onAnimationEnd={hold.onDone}
          />
        </span>
      )}
    </motion.figure>
  );
}

function TileVideo({ clip, active }: { clip: HeroClip; active: boolean }) {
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
      poster={clip.poster}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      className="vgrid-media"
    />
  );
}
