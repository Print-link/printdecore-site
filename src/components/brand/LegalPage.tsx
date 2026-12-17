/**
 * LegalPage
 *
 * Shared layout for the policies: the page headline, the short version, a
 * contents list that follows the reader down the page, then the sections.
 */

import { useEffect, useState, type ReactNode } from "react";
import { PageHero } from "./PageHero";
import { scrollToId } from "../motion/SmoothScroll";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  lede: string;
  updated: string;
  /** The three or four things most people came to check */
  summary: { title: string; text: string }[];
  sections: LegalSection[];
}

export function LegalPage({ title, lede, updated, summary, sections }: LegalPageProps) {
  const [current, setCurrent] = useState(sections[0]?.id);

  // The page is drawn after it loads, so a link to a section has to be followed here
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return window.scrollTo(0, 0);
    const frame = requestAnimationFrame(() => scrollToId(id));
    return () => cancelAnimationFrame(frame);
  }, [title]);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        const seen = entries.find((e) => e.isIntersecting);
        if (seen) setCurrent(seen.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) watcher.observe(el);
    });
    return () => watcher.disconnect();
  }, [sections]);

  return (
    <>
      <PageHero title={title} lede={lede} />

      <section className="bg-stock py-14 lg:py-16" aria-label="The short version">
        <div className="shell">
          <dl className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {summary.map((item) => (
              <div key={item.title}>
                <dt className="type-title text-[1.2rem]">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="text-[0.95rem] text-ink-muted">Last updated {updated}</p>
              <ol className="mt-5 space-y-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={current === s.id ? "location" : undefined}
                      className={`block border-l-[3px] py-1.5 pl-4 transition-colors ${
                        current === s.id
                          ? "border-primary font-semibold text-ink"
                          : "border-stock-deep text-ink-muted hover:text-ink"
                      }`}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="space-y-14 lg:col-span-8">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28" aria-labelledby={`${s.id}-title`}>
                <h2 id={`${s.id}-title`} className="type-title text-[1.6rem] sm:text-[1.9rem]">
                  {s.title}
                </h2>
                <div className="legal-copy mt-5 max-w-2xl">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
