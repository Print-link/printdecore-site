/**
 * Video grid (desktop hero)
 *
 * A bento of seven video tiles: one large feature, one tall, one wide and
 * four small, framed by crop marks like a contact sheet. On load the tiles wipe in one
 * after another.
 *
 * The feature tile walks a set order (posters, branded cups, banners…), each
 * clip showing what the headline names: the hero puts the feature's word in
 * its headline (`onFeature`) on the same beat as the wipe, and a bar runs
 * until the next change. Between feature changes the small tiles swap their
 * footage one at a time, in a scattered order, so the whole sheet keeps
 * moving. Every new clip wipes up from the bottom behind a yellow
 * print-head line. No clip ever shows in two tiles at once.
 *
 * Nothing changes while the grid is off screen or the tab is hidden. With
 * reduced motion or data saver on, the tiles show stills and stay put.
 */

import { useEffect, useReducer, useRef, useState } from "react";
import { HERO_REEL, type ReelClip } from "./heroReel";

/** How long each feature clip holds, in ms */
const HOLD = 5500;

/** How often one of the small tiles swaps its clip, in ms */
const SWAP = 1900;

const byId = (id: string) => HERO_REEL.find((c) => c.id === id)!;

/** The feature's order; each word in the headline matches its footage */
const FEATURE_ORDER = ["colour-poster", "cup-print", "banner-install", "flyers", "screen-printing", "menu-stand", "sale-signs", "press-sheets"].map(byId);

type Slot = "feature" | "a" | "b" | "tall" | "c" | "d" | "wide";
const SLOTS: Slot[] = ["feature", "a", "tall", "b", "c", "d", "wide"];

type SmallSlot = Exclude<Slot, "feature">;
const SMALL_SLOTS: SmallSlot[] = ["a", "tall", "b", "c", "d", "wide"];

/** The small tiles' first footage, none of it in the feature's order */
const FIRST_SMALL = ["mug-close", "laminator", "paper-printer", "card-black-mug", "paper-stacks", "mug-card"].map(byId);

/** The order the small tiles swap in, scattered so neighbours rarely go together */
const SWAP_ORDER = [5, 0, 3, 1, 4, 2];

interface GridState {
  /** How many times the feature has changed */
  at: number;
  /** Each small tile's clip, in SMALL_SLOTS order */
  small: ReelClip[];
  /** How many small-tile swaps so far */
  swaps: number;
  /** Where the next search for a fresh clip starts in HERO_REEL */
  cursor: number;
}

const featureAt = (at: number) => FEATURE_ORDER[at % FEATURE_ORDER.length];

/** The next clip, from `cursor` on, that no tile shows and the feature won't show next */
function fresh(state: GridState, at: number, small: ReelClip[]) {
  const busy = new Set([featureAt(at), featureAt(at + 1), ...small]);
  for (let i = 0; i < HERO_REEL.length; i++) {
    const n = (state.cursor + i) % HERO_REEL.length;
    if (!busy.has(HERO_REEL[n])) return { clip: HERO_REEL[n], cursor: n + 1 };
  }
  return null;
}

function grid(state: GridState, action: "feature" | "swap"): GridState {
  if (action === "feature") {
    // A small tile showing the new feature swaps away from it at once
    const at = state.at + 1;
    let { cursor } = state;
    const small = [...state.small];
    small.forEach((clip, i) => {
      if (clip !== featureAt(at)) return;
      const pick = fresh({ ...state, cursor }, at, small);
      if (pick) {
        small[i] = pick.clip;
        cursor = pick.cursor;
      }
    });
    return { ...state, at, small, cursor };
  }
  const slot = SWAP_ORDER[state.swaps % SWAP_ORDER.length];
  const pick = fresh(state, state.at, state.small);
  if (!pick) return state;
  const small = [...state.small];
  small[slot] = pick.clip;
  return { ...state, small, swaps: state.swaps + 1, cursor: pick.cursor };
}

function wantsStill(reduce: boolean) {
  if (reduce || typeof navigator === "undefined") return reduce;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

interface VideoGridProps {
  reduce: boolean;
  /** Called with each clip the feature tile changes to */
  onFeature?: (clip: ReelClip) => void;
}

export function VideoGrid({ reduce, onFeature }: VideoGridProps) {
  const root = useRef<HTMLDivElement>(null);
  const [still] = useState(() => wantsStill(reduce));
  const [{ at, small }, dispatch] = useReducer(grid, { at: 0, small: FIRST_SMALL, swaps: 0, cursor: 0 });
  const [active, setActive] = useState(true);
  const featured = featureAt(at);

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

  // The feature moves on when its bar fills
  const next = () => dispatch("feature");

  // In between, the small tiles swap one at a time
  useEffect(() => {
    if (!active || still) return;
    const t = window.setInterval(() => dispatch("swap"), SWAP);
    return () => window.clearInterval(t);
  }, [active, still]);

  // The headline changes with the feature, on the same beat
  useEffect(() => {
    feature.current?.(featured);
  }, [featured]);

  return (
    <div ref={root} className="vgrid">
      {SLOTS.map((slot, i) => (
        <Tile
          key={slot}
          slot={slot}
          clip={slot === "feature" ? featured : small[SMALL_SLOTS.indexOf(slot)]}
          index={i}
          still={still}
          active={active}
          hold={slot === "feature" && !still ? { round: at, ms: HOLD, running: active, onDone: next } : undefined}
        />
      ))}
      {(["tl", "tr", "bl", "br"] as const).map((corner) => (
        <span key={corner} data-at={corner} aria-hidden className="vgrid-mark" />
      ))}
    </div>
  );
}

interface Layer {
  clip: ReelClip;
  key: number;
}

function Tile({
  slot,
  clip,
  index,
  still,
  active,
  hold,
}: {
  slot: Slot;
  clip: ReelClip;
  index: number;
  still: boolean;
  active: boolean;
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
    <figure className="vgrid-tile" data-slot={slot} aria-label={clip.label}>
      {layers.map((l) => (
        <div
          key={l.key}
          className="vgrid-layer"
          data-enter={l.key > 0 || undefined}
          data-intro={l.key === 0 || undefined}
          style={l.key === 0 ? { animationDelay: intro } : undefined}
        >
          {still ? (
            <img src={l.clip.poster.replace("w=480", "w=960")} alt="" className="vgrid-media" />
          ) : (
            <TileVideo clip={l.clip} active={active} />
          )}
        </div>
      ))}
      <span key={top.key} className="vgrid-head" aria-hidden style={top.key === 0 ? { animationDelay: intro } : undefined} />

      <figcaption className="vgrid-label">
        <span className="chip-dot" />
        <span className="font-semibold text-ink">{clip.tag}</span>
        {slot === "feature" && <span className="text-ink-muted">{clip.detail}</span>}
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
    </figure>
  );
}

function TileVideo({ clip, active }: { clip: ReelClip; active: boolean }) {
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
      poster={clip.poster.replace("w=480", "w=960")}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      className="vgrid-media"
    />
  );
}
