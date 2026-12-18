/**
 * Video chip wall
 *
 * A tilted plane of rounded video tiles in columns that drift slowly, alternate
 * columns in opposite directions. At rest a tile shows a still. Every second or
 * so a random tile in view wakes up: its clip plays (muted) in full colour, a
 * label says what is being printed, and `onFeature` tells the hero, which puts
 * the same word in its headline. After a few seconds the tile settles back.
 *
 * Only the tiles that are playing load a video, and only a few play at once.
 * Nothing plays while the wall is off screen or the tab is hidden; with
 * reduced motion or data saver on, the wall stays still and shows stills.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { HERO_REEL, type ReelClip } from "./heroReel";

const PER_COLUMN = 9;
/** How many tiles play at the same time */
const MAX_PLAYING = { phone: 2, desktop: 4 };
/** How long a tile plays, in ms */
const PLAY_FOR = [5600, 8400] as const;
/** How often a new tile may wake up, in ms */
const WAKE_EVERY = 1700;

interface Playing {
  clip: string;
  until: number;
}

interface VideoChipWallProps {
  reduce: boolean;
  /** Called with the clip of each tile that wakes up, and how long it plays (ms) */
  onFeature?: (clip: ReelClip, ms: number) => void;
  /**
   * Where tiles may wake up, as a fraction of the wall's width from the left
   * (the part before it is faded out by the hero's mask).
   */
  liveFrom?: number;
  /** How many columns of tiles */
  columns?: number;
}

function wantsStill(reduce: boolean) {
  if (reduce) return true;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

export function VideoChipWall({ reduce, onFeature, liveFrom = 0, columns: count = 6 }: VideoChipWallProps) {
  const root = useRef<HTMLDivElement>(null);
  const playing = useRef(new Map<string, Playing>());
  const feature = useRef(onFeature);
  useEffect(() => {
    feature.current = onFeature;
  });
  /** The tiles playing now, as rendered */
  const [lit, setLit] = useState<ReadonlySet<string>>(() => new Set());

  // Each column starts at a different clip so neighbours don't match
  const columns = useMemo(
    () =>
      Array.from({ length: count }, (_, c) =>
        Array.from({ length: PER_COLUMN }, (_, i) => HERO_REEL[(c * 5 + i * 3 + (c % 3)) % HERO_REEL.length]),
      ),
    [count],
  );

  useEffect(() => {
    const el = root.current;
    if (!el || wantsStill(reduce)) return;

    let inView = true;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.05 });
    io.observe(el);

    const tick = () => {
      if (!inView || document.hidden) return;
      const now = performance.now();
      const map = playing.current;
      let changed = false;

      for (const [key, p] of map) {
        if (p.until < now) {
          map.delete(key);
          changed = true;
        }
      }

      const max = window.innerWidth < 768 ? MAX_PLAYING.phone : MAX_PLAYING.desktop;
      if (map.size < max) {
        const box = el.getBoundingClientRect();
        const left = box.left + box.width * liveFrom;
        const right = Math.min(box.right, window.innerWidth);
        const top = Math.max(box.top, 0) + box.height * 0.12;
        const bottom = Math.min(box.bottom, window.innerHeight) - box.height * 0.14;
        const busy = new Set([...map.values()].map((p) => p.clip));
        const candidates = [...el.querySelectorAll<HTMLElement>("[data-chip]")].filter((tile) => {
          const r = tile.getBoundingClientRect();
          const cy = r.top + r.height / 2;
          return (
            !map.has(tile.dataset.chip!) &&
            !busy.has(tile.dataset.clip!) &&
            r.left > left &&
            r.right < right - 16 &&
            cy > top &&
            cy < bottom
          );
        });
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        if (pick) {
          const [lo, hi] = PLAY_FOR;
          const clipId = pick.dataset.clip!;
          const ms = lo + Math.random() * (hi - lo);
          map.set(pick.dataset.chip!, { clip: clipId, until: now + ms });
          const clip = HERO_REEL.find((c) => c.id === clipId);
          if (clip) feature.current?.(clip, ms);
          changed = true;
        }
      }

      if (changed) setLit(new Set(map.keys()));
    };

    const first = window.setTimeout(tick, 700);
    const id = window.setInterval(tick, WAKE_EVERY);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
      io.disconnect();
    };
  }, [reduce, liveFrom]);

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="chip-plane">
        {columns.map((tiles, c) => (
          <div key={c} className="relative min-w-0 flex-1">
            <div
              className={`chip-col ${c % 2 ? "chip-col-down" : ""}`}
              style={{
                animationDuration: `${110 + ((c * 13) % 30)}s`,
                animationDelay: `-${(c * 17) % 60}s`,
              }}
            >
              {[0, 1].map((copy) =>
                tiles.map((clip, i) => {
                  const key = `${c}-${i}-${copy}`;
                  return <Chip key={key} chipKey={key} clip={clip} on={lit.has(key)} />;
                }),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Chip({ clip, chipKey, on }: { clip: ReelClip; chipKey: string; on: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(on);
  const [ready, setReady] = useState(false);

  // Load the video as soon as the tile wakes; forget it was ready once it sleeps
  if (on && !mounted) setMounted(true);
  if (!on && ready) setReady(false);

  // Let it fade out before dropping the video
  useEffect(() => {
    if (on) return;
    const t = window.setTimeout(() => setMounted(false), 900);
    return () => window.clearTimeout(t);
  }, [on]);

  // iOS only autoplays when the element is muted before it plays
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [mounted]);

  const lit = on && ready;

  return (
    <div data-chip={chipKey} data-clip={clip.id} data-shape={clip.shape} data-lit={lit || undefined} className="chip">
      <img src={clip.poster} alt="" loading="lazy" decoding="async" className="chip-still" />
      {mounted && (
        <video
          ref={video}
          src={clip.src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onPlaying={() => setReady(true)}
          className="chip-video"
        />
      )}
      <span className="chip-label">
        <span className="chip-dot" />
        <span className="font-semibold text-ink">{clip.tag}</span>
        <span className="text-ink-muted">{clip.detail}</span>
      </span>
    </div>
  );
}
