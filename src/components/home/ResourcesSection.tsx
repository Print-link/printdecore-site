/**
 * Resources Section
 *
 * Horizontal carousel of YouTube videos showcasing print business content.
 */

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { type CountryConfig } from "../../config/countries";

interface StatsSectionProps {
  country: CountryConfig;
}

const videos = [
  { id: "FEp81vGV9c4", title: "" },
  { id: "Q-30xv3VHVc", title: "" },
  { id: "SNyxMukdNoM", title: "" },
  { id: "0KILF-V4QcY", title: "" },
  { id: "aa2QE76Ag1M", title: "" },
  { id: "4qVZySy-Ing", title: "" },
];

export function ResourcesSection({ country }: StatsSectionProps) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [animRef, animInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-play the first video when section enters view, stop all when leaving
  useEffect(() => {
    if (inView && !activeVideo) {
      setActiveVideo(videos[0].id);
    } else if (!inView && activeVideo) {
      setActiveVideo(null);
    }
  }, [inView, activeVideo]);

  const setRefs = (node: HTMLDivElement | null) => {
    ref(node);
    animRef(node);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.offsetWidth * 0.7;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="resources"
      className="py-24 lg:py-32 bg-[#181611] dark:bg-[#0f0d08] relative overflow-hidden"
    >
      {/* Decorative blurs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={setRefs}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={animInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div>
            <p className="text-sm font-bold text-primary uppercase tracking-wide mb-3">
              Resources
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
              Powering print businesses across {country.name}
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl">
              Watch how vendors and customers use Printdecore to grow their
              businesses.
            </p>
          </div>

          {/* Navigation arrows — desktop */}
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => scroll("left")}
              className="p-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Video Carousel */}
        <motion.div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          initial={{ opacity: 0 }}
          animate={animInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              className="flex-shrink-0 w-[85vw] sm:w-[55vw] lg:w-[42%] snap-start"
              initial={{ opacity: 0, y: 20 }}
              animate={animInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900 group">
                {activeVideo === video.id ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                    title={video.title || `Video ${index + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                ) : (
                  <button
                    onClick={() => setActiveVideo(video.id)}
                    className="w-full h-full relative"
                    aria-label={`Play ${video.title || `video ${index + 1}`}`}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title || `Video ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Play overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center transition-all group-hover:scale-110 shadow-lg">
                        <Play className="w-6 h-6 sm:w-7 sm:h-7 text-[#181611] ml-1" />
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation arrows — mobile */}
        <div className="flex sm:hidden items-center justify-center gap-3 mt-6">
          <button
            onClick={() => scroll("left")}
            className="p-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
