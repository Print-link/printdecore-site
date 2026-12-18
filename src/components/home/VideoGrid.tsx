/**
 * Video grid (desktop hero)
 *
 * A bento of five video tiles: one large feature, one tall, three small,
 * framed by crop marks like a contact sheet. On load the tiles wipe in one
 * after another.
 *
 * Only the feature tile changes, and it walks a set order (posters, branded
 * cups, banners…), each clip showing what the headline names: the hero puts
 * the feature's word in its headline (`onFeature`) on the same beat as the
 * wipe. The new clip wipes up from the bottom behind a yellow print-head
 * line, and a bar runs until the next change. The small tiles keep looping
 * their own footage, quieter, so the words stay the focus.
 *
 * Nothing changes while the grid is off screen or the tab is hidden. With
 * reduced motion or data saver on, the tiles show stills and stay put.
 */

import { useEffect, useRef, useState } from "react";
import { HERO_REEL, type ReelClip } from "./heroReel";

/** How long each feature clip holds, in ms */
const HOLD = 5500;

const byId = (id: string) => HERO_REEL.find((c) => c.id === id)!;

/** The feature's order; each word in the headline matches its footage */
const FEATURE_ORDER = ["colour-poster", "cup-print", "banner-install", "flyers", "screen-printing", "menu-stand", "sale-signs", "press-sheets"].map(byId);

type Slot = "feature" | "top" | "tall" | "left" | "right";
const SLOTS: Slot[] = ["feature", "top", "tall", "left", "right"];

/** The small tiles' footage, none of it in the feature's order */
const SMALL: Record<Exclude<Slot, "feature">, ReelClip> = {
  top: byId("paper-printer"),
  tall: byId("laminator"),
  left: byId("paper-stacks"),
  right: byId("mug-close"),
};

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
  const [at, setAt] = useState(0);
  const [active, setActive] = useState(true);
  const featured = FEATURE_ORDER[at % FEATURE_ORDER.length];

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
  const next = () => setAt((n) => n + 1);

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
          clip={slot === "feature" ? featured : SMALL[slot]}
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
