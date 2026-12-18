/**
 * Closing call to action: a process-yellow panel. On the left, the case for
 * ordering through Printdecore and the two ways in; on the right, the app's
 * shop list on a phone rising out of the panel's bottom edge.
 */

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { type CountryConfig } from "../../config/countries";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CUSTOMER_APP_URL } from "../../config/links";
import { Reveal } from "../motion/Reveal";
import { AppStoreBadge } from "../brand/AppStoreBadge";
import { Phone } from "../brand/Devices";
import courier from "../../assets/optimized/courier.webp";

interface CTASectionProps {
  country: CountryConfig;
}

export function CTASection({ country }: CTASectionProps) {
  const firstCity = country.cities[0]?.name ?? country.name;
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);

  const phone = (
    <Phone shot="shop" fallback={courier} alt="Print shops near you in the Printdecore app" className="w-full" />
  );

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="shell">
        <Reveal y={40}>
          <div
            ref={ref}
            className="relative grid grid-cols-1 overflow-hidden rounded-[32px] bg-primary px-6 pt-14 sm:px-12 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-24"
          >
            <div className="lg:col-span-7">
              <h2 className="type-display text-balance text-[clamp(2.5rem,5vw,4.75rem)]">
                Stop walking from shop to shop for a price
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
                See what verified print shops in {firstCity} charge, order in
                minutes and follow the job until it's done.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={CUSTOMER_APP_URL} className="btn btn-ink w-full sm:w-auto">
                  Start ordering
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  onClick={() => navigate(`/${country.locale}/vendors`)}
                  className="btn btn-soft w-full sm:w-auto"
                >
                  List your print shop
                </button>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <AppStoreBadge />
                <span className="text-sm font-medium text-ink/70">Now on iPhone</span>
              </div>
            </div>

            {/* The phone stands on the panel's bottom edge, which crops it */}
            <div className="relative mt-12 h-[22rem] sm:h-[26rem] lg:col-span-5 lg:mt-0 lg:h-auto">
              <div className="absolute left-1/2 top-0 w-[15.5rem] -translate-x-1/2 sm:w-[17rem] lg:top-2 lg:w-[18.5rem]">
                <motion.div style={{ y: reduce ? 0 : y }}>{phone}</motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
