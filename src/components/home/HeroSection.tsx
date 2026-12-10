/**
 * Hero
 *
 * Centred headline whose words rise into place, one sentence, two actions,
 * then three phones showing the app. On load the phones rise in turn; as
 * the page scrolls, the outer two fan out and the centre one lifts.
 */

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { EASE_OUT, Words } from "../motion/Reveal";
import { Phone } from "../brand/Devices";
import { WaitlistModal } from "../WaitlistModal";
import customerPhone from "../../assets/optimized/customer-phone.webp";
import stickerRolls from "../../assets/optimized/sticker-rolls.webp";
import courier from "../../assets/optimized/courier.webp";

interface HeroSectionProps {
  country: CountryConfig;
}

function listCities(country: CountryConfig) {
  const names = country.cities.slice(0, 3).map((c) => c.name);
  if (names.length <= 1) return names[0] ?? country.name;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export function HeroSection({ country }: HeroSectionProps) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [showWaitlist, setShowWaitlist] = useState(false);

  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start end", "end start"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const sideX = useTransform(p, [0.2, 0.7], [0, 46]);
  const sideXNeg = useTransform(sideX, (v) => -v);
  const sideRot = useTransform(p, [0.2, 0.7], [0, 3]);
  const sideRotNeg = useTransform(sideRot, (v) => -v);
  const centreY = useTransform(p, [0.2, 0.7], [0, -36]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 80 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.2, ease: EASE_OUT, delay },
        };

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: EASE_OUT, delay },
        };

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Soft warm light behind the phones */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[46%] h-[46rem] w-[72rem] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(251,189,35,0.22), rgba(251,189,35,0.06) 55%, transparent)",
        }}
      />

      <div className="shell relative pt-16 text-center sm:pt-24 lg:pt-28">
        <motion.p
          {...fade(0)}
          className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.875rem] font-medium text-ink-soft shadow-[inset_0_0_0_1px_#E3E6EA]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Opening first in {listCities(country)}
        </motion.p>

        <Words
          as="h1"
          immediate
          delay={0.15}
          text="Order prints from shops near you"
          className="type-display mx-auto mt-6 max-w-[14ch] text-balance text-[clamp(2.75rem,6.6vw,5.75rem)] text-ink"
        />

        <motion.p
          {...fade(0.55)}
          className="mx-auto mt-6 max-w-[38rem] text-[1.125rem] leading-relaxed text-ink-muted sm:text-[1.25rem]"
        >
          Upload your file, compare prices from verified print shops and get
          it delivered. You only pay the shop once you're happy with the job.
        </motion.p>

        <motion.div
          {...fade(0.7)}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            onClick={() => setShowWaitlist(true)}
            className="btn btn-ink w-full sm:w-auto"
          >
            Join the waitlist
          </button>
          <button
            onClick={() => navigate(`/${country.locale}/vendors`)}
            className="btn btn-soft w-full sm:w-auto"
          >
            List your print shop
          </button>
        </motion.div>
      </div>

      {/* Phones */}
      <div
        ref={stage}
        className="relative mx-auto mt-16 flex h-[30rem] max-w-[64rem] items-start justify-center sm:mt-20 sm:h-[38rem] lg:h-[44rem]"
      >
        <motion.div
          className="absolute top-16 w-[44%] max-w-[15rem] sm:top-20 sm:w-[30%] sm:max-w-[17rem]"
          style={{ x: reduce ? 0 : sideXNeg, rotate: reduce ? -6 : sideRotNeg, left: "8%" }}
        >
          <motion.div {...rise(0.75)} style={{ rotate: -6 }}>
            <Phone
              shot="categories"
              fallback={stickerRolls}
              alt="Print categories in the Printdecore app"
              className="w-full"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute right-[8%] top-16 w-[44%] max-w-[15rem] sm:top-20 sm:w-[30%] sm:max-w-[17rem]"
          style={{ x: reduce ? 0 : sideX, rotate: reduce ? 6 : sideRot }}
        >
          <motion.div {...rise(0.9)} style={{ rotate: 6 }}>
            <Phone
              shot="shop"
              fallback={courier}
              alt="Print shops in the Printdecore app"
              className="w-full"
            />
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-10 w-[56%] max-w-[18.5rem] sm:w-[34%] sm:max-w-[20rem]"
          style={{ y: reduce ? 0 : centreY }}
        >
          <motion.div {...rise(0.6)}>
            <Phone
              shot="home"
              fallback={customerPhone}
              alt="The Printdecore app home screen"
              className="w-full"
            />
          </motion.div>
        </motion.div>

        {/* Fade the phones into the next section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-b from-transparent to-white"
        />
      </div>

      <WaitlistModal
        isOpen={showWaitlist}
        onClose={() => setShowWaitlist(false)}
        country={country.code}
      />
    </section>
  );
}
