/**
 * Hero
 *
 * Bolt-style: a centred headline, one sentence, two actions, then a single
 * wide photograph. As the page scrolls, the photo draws in from the edges
 * and its corners round off.
 */

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { PressHeadline } from "../brand/PressHeadline";
import { WaitlistModal } from "../WaitlistModal";
import heroPhoto from "../../assets/optimized/large-format-press.webp";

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

  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start 85%", "start 15%"],
  });
  const inset = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const radius = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const clip = useMotionTemplate`inset(0px ${inset}px round ${radius}px)`;

  return (
    <section className="bg-white">
      <div className="shell pb-12 pt-14 text-center sm:pt-20 lg:pb-16 lg:pt-24">
        <PressHeadline
          lines={["Order prints from shops near you"]}
          className="mx-auto max-w-[15ch] text-balance text-[clamp(2.6rem,6.2vw,5.5rem)]"
        />
        <p className="mx-auto mt-6 max-w-[40rem] text-[1.125rem] leading-relaxed text-ink-muted sm:text-[1.25rem]">
          Upload your file, compare prices from verified print shops and get
          your prints delivered. You only pay the shop once you're happy with
          the job.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => setShowWaitlist(true)}
            className="btn btn-ink w-full sm:w-auto"
          >
            Join the waitlist
          </button>
          <button
            onClick={() => navigate(`/${country.locale}/vendors`)}
            className="btn w-full bg-stock text-ink hover:bg-stock-deep sm:w-auto"
          >
            List your print shop
          </button>
        </div>
        <p className="mt-6 text-[0.95rem] text-ink-muted">
          Opening first in {listCities(country)}.
        </p>
      </div>

      <div ref={photoRef}>
        <motion.div
          className="relative h-[46vh] min-h-[20rem] w-full overflow-hidden bg-stock sm:h-[58vh] lg:h-[68vh] lg:max-h-[44rem]"
          style={reduce ? { clipPath: "inset(0px 24px round 24px)" } : { clipPath: clip }}
        >
          <img
            src={heroPhoto}
            alt="A wide-format printer printing a full-colour banner"
            className="h-full w-full object-cover object-[50%_78%]"
          />
        </motion.div>
      </div>

      <WaitlistModal
        isOpen={showWaitlist}
        onClose={() => setShowWaitlist(false)}
        country={country.code}
      />
    </section>
  );
}
