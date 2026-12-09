/**
 * PageHero
 *
 * Shared opening for inner pages: a large left-aligned headline, a lede,
 * optional actions or an aside, and the press control strip underneath.
 */

import type { ReactNode } from "react";
import { ControlStrip } from "./ControlStrip";

interface PageHeroProps {
  title: ReactNode;
  lede?: ReactNode;
  /** Buttons or links under the lede */
  actions?: ReactNode;
  /** Optional right-hand column (desktop) */
  aside?: ReactNode;
  tone?: "light" | "ink";
}

export function PageHero({
  title,
  lede,
  actions,
  aside,
  tone = "light",
}: PageHeroProps) {
  const ink = tone === "ink";
  return (
    <section className={ink ? "bg-ink text-white" : "bg-white text-ink"}>
      <div className="shell grid grid-cols-1 gap-10 pb-14 pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-20">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          <h1 className="type-display text-[clamp(2.75rem,6.4vw,6.25rem)]">
            {title}
          </h1>
          {lede && (
            <p
              className={`mt-8 max-w-2xl text-[1.1875rem] leading-relaxed sm:text-[1.3rem] ${
                ink ? "text-white/70" : "text-[#4a5160]"
              }`}
            >
              {lede}
            </p>
          )}
          {actions && <div className="mt-10 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside && (
          <div className="lg:col-span-5 lg:self-end">{aside}</div>
        )}
      </div>
      <ControlStrip />
    </section>
  );
}

/** Left-aligned section heading used across inner pages */
export function SectionIntro({
  title,
  lede,
  tone = "light",
  className = "",
}: {
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "ink";
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-6 max-w-2xl text-[1.1875rem] leading-relaxed ${
            tone === "ink" ? "text-white/70" : "text-[#4a5160]"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
