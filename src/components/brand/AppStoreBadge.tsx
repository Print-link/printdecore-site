/**
 * "Download on the App Store" badge, linking to the Printdecore customer app.
 * `dark` is the black badge for light backgrounds; `light` the white one for
 * dark backgrounds (the footer).
 */

import { APP_STORE_URL } from "../../config/links";

interface AppStoreBadgeProps {
  tone?: "dark" | "light";
  className?: string;
}

export function AppStoreBadge({ tone = "dark", className = "" }: AppStoreBadgeProps) {
  const colours =
    tone === "dark"
      ? "bg-black text-white ring-black hover:bg-ink"
      : "bg-white text-black ring-white hover:bg-white/90";

  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Printdecore on the App Store"
      className={`inline-flex h-12 items-center gap-2.5 rounded-[0.7rem] px-4 ring-1 transition-colors ${colours} ${className}`}
    >
      <svg viewBox="0 0 384 512" className="h-6 w-6 flex-none" fill="currentColor" aria-hidden>
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[0.625rem] font-medium tracking-wide opacity-90">Download on the</span>
        <span className="mt-0.5 text-[1.1875rem] font-semibold tracking-[-0.01em]">App Store</span>
      </span>
    </a>
  );
}
