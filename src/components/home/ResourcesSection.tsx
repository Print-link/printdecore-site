/**
 * Resources
 *
 * YouTube videos about running and growing a print business.
 * Videos load only when someone presses play.
 */

import { Reveal } from "../motion/Reveal";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { type CountryConfig } from "../../config/countries";

interface ResourcesSectionProps {
  country: CountryConfig;
}

const videos = [
  { id: "FEp81vGV9c4" },
  { id: "Q-30xv3VHVc" },
  { id: "SNyxMukdNoM" },
  { id: "0KILF-V4QcY" },
  { id: "aa2QE76Ag1M" },
  { id: "4qVZySy-Ing" },
];

export function ResourcesSection({ country }: ResourcesSectionProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: (direction === "left" ? -1 : 1) * el.offsetWidth * 0.75,
      behavior: "smooth",
    });
  };

  return (
    <section id="resources" className="scroll-mt-20 bg-stock py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
              Learn the print business
            </h2>
            <p className="type-lede mt-6">
              Short videos for print shops in {country.name}: pricing jobs,
              working with clients and growing beyond walk-in orders.
            </p>
          </Reveal>
          <div className="flex gap-2">
            {(["left", "right"] as const).map((dir) => (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-ink hover:text-white"
                aria-label={dir === "left" ? "Previous videos" : "Next videos"}
              >
                {dir === "left" ? (
                  <ChevronLeft className="h-5 w-5" />
                ) : (
                  <ChevronRight className="h-5 w-5" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 scrollbar-none [scroll-padding-inline:1.25rem] sm:[scroll-padding-inline:2rem] lg:[scroll-padding-inline:max(3rem,calc((100vw-88rem)/2+3rem))]"
      >
        <span aria-hidden className="w-0 flex-shrink-0 pl-0 sm:pl-3 lg:pl-[max(1.75rem,calc((100vw-88rem)/2+1.75rem))]" />
        {videos.map((video, index) => (
          <div
            key={video.id}
            className="w-[84vw] flex-shrink-0 snap-start sm:w-[56vw] lg:w-[38rem]"
          >
            <div className="relative aspect-video overflow-hidden rounded-[22px] bg-ink">
              {activeVideo === video.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                  title={`Printdecore resource video ${index + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  onClick={() => setActiveVideo(video.id)}
                  className="group relative h-full w-full"
                  aria-label={`Play video ${index + 1}`}
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                    loading="lazy"
                  />
                  <span className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-ink transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </button>
              )}
            </div>
          </div>
        ))}
        <span aria-hidden className="w-2 flex-shrink-0 lg:w-12" />
      </div>
    </section>
  );
}
