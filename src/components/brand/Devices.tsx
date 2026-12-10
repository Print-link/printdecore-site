/**
 * Device frames for product screenshots.
 *
 * Screenshots live in src/assets/screens/. A file is matched by the start of
 * its name, e.g. "home.png", "home-screen.jpg" → shot "home".
 * Until a screenshot is added, the frame shows the fallback photo.
 */

import type { ReactNode } from "react";

const SHOTS = import.meta.glob("../../assets/screens/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export type ShotName =
  | "home"
  | "categories"
  | "shop"
  | "configure"
  | "assistant"
  | "tray"
  | "chat"
  | "tracking"
  | "dashboard";

export function getShot(name: ShotName): string | undefined {
  const key = Object.keys(SHOTS).find((path) => {
    const file = path.split("/").pop()?.toLowerCase() ?? "";
    return file.startsWith(name);
  });
  return key ? SHOTS[key] : undefined;
}

interface PhoneProps {
  shot: ShotName;
  fallback: string;
  alt: string;
  className?: string;
  /** Extra content drawn over the screen (e.g. a crossfade) */
  children?: ReactNode;
}

/** A modern phone: thin even bezel, rounded screen, dynamic island. */
export function Phone({ shot, fallback, alt, className = "", children }: PhoneProps) {
  const src = getShot(shot);
  return (
    <div
      className={`relative aspect-[9/19.2] rounded-[14%/6.6%] bg-[#0d1119] p-[3.2%] shadow-[0_50px_100px_-30px_rgba(20,26,38,0.45),0_18px_36px_-18px_rgba(20,26,38,0.35),inset_0_0_0_1.5px_rgba(255,255,255,0.08)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[11.5%/5.4%] bg-stock">
        {children ?? <PhoneScreen src={src} fallback={fallback} alt={alt} />}
        <span
          aria-hidden
          className="absolute left-1/2 top-[1.6%] h-[2.7%] w-[27%] -translate-x-1/2 rounded-full bg-[#0d1119]"
        />
      </div>
    </div>
  );
}

export function PhoneScreen({
  src,
  fallback,
  alt,
}: {
  src?: string;
  fallback: string;
  alt: string;
}) {
  return (
    <img
      src={src ?? fallback}
      alt={alt}
      loading="lazy"
      className={`absolute inset-0 h-full w-full ${src ? "object-cover object-top" : "object-cover"}`}
    />
  );
}

interface BrowserProps {
  shot: ShotName;
  fallback: string;
  alt: string;
  url?: string;
  className?: string;
}

/** A minimal desktop browser window. */
export function BrowserWindow({
  shot,
  fallback,
  alt,
  url = "agents.printdecore.com",
  className = "",
}: BrowserProps) {
  const src = getShot(shot);
  return (
    <div
      className={`overflow-hidden rounded-[18px] bg-white shadow-[0_50px_100px_-40px_rgba(20,26,38,0.4),0_0_0_1px_rgba(20,26,38,0.06)] ${className}`}
    >
      <div className="flex h-10 items-center gap-3 border-b border-stock-deep bg-[#fbfbfc] px-4">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto rounded-md bg-stock px-10 py-1 text-xs text-ink-muted">
          {url}
        </span>
        <span className="w-[52px]" aria-hidden />
      </div>
      <div className="relative aspect-[16/10] bg-stock">
        <img
          src={src ?? fallback}
          alt={alt}
          loading="lazy"
          className={`absolute inset-0 h-full w-full ${src ? "object-cover object-top" : "object-cover"}`}
        />
      </div>
    </div>
  );
}
