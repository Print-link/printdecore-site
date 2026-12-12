/**
 * App screens
 *
 * The app, shown the way it is used: one phone per panel, standing straight
 * and rising out of the bottom of a soft panel, cropped by its edge. The
 * large panel shows the home screen with a sample Print Assistant chat
 * floating beside it; the small one shows the categories. As each panel
 * comes into view its phone rises a little.
 */

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Reveal } from "../motion/Reveal";
import { Phone } from "../brand/Devices";
import customerPhone from "../../assets/optimized/customer-phone.webp";
import stickerRolls from "../../assets/optimized/sticker-rolls.webp";

/** A panel whose phone rises out of its bottom edge as it scrolls into view */
function Stage({
  className,
  phoneClassName,
  phone,
  children,
}: {
  className: string;
  phoneClassName: string;
  phone: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.55], [90, 0]);

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[2rem] bg-stock ${className}`}>
      {children}
      <div className={`absolute ${phoneClassName}`}>
        <motion.div style={{ y: reduce ? 0 : y }}>{phone}</motion.div>
      </div>
    </div>
  );
}

function Bubble({ from, children }: { from: "you" | "assistant"; children: ReactNode }) {
  return from === "you" ? (
    <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[0.8125rem] leading-snug text-white">
      {children}
    </p>
  ) : (
    <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-stock px-3.5 py-2.5 text-[0.8125rem] leading-snug text-ink">
      {children}
    </p>
  );
}

export function AppScreensSection() {
  return (
    <section className="bg-white pb-24 lg:pb-32">
      <div className="shell">
        <Reveal className="max-w-3xl">
          <h2 className="type-headline text-balance text-[clamp(2.25rem,4.4vw,4rem)]">
            Order prints from your phone
          </h2>
          <p className="mt-5 max-w-xl text-[1.125rem] leading-relaxed text-ink-muted">
            Browse what shops near you print, compare their prices and order,
            without a single phone call.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Stage
              className="h-[38rem] sm:h-[44rem]"
              phoneClassName="left-1/2 top-[13.5rem] w-[16.5rem] -translate-x-1/2 sm:top-[12rem] sm:w-[19rem] lg:left-auto lg:right-[12%] lg:translate-x-0"
              phone={
                <Phone shot="home" fallback={customerPhone} alt="The Printdecore app home screen" className="w-full" />
              }
            >
              <div className="relative z-10 max-w-[24rem] p-8 sm:p-10">
                <h3 className="type-title text-[1.5rem] sm:text-[1.75rem]">Ask the Print Assistant</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  Not sure what to order? Describe the job and it finds the
                  product, the shops and the price.
                </p>
              </div>

              {/* Sample chat, floating beside the phone */}
              <div className="absolute bottom-24 left-[16%] z-20 hidden w-[17.5rem] rounded-3xl bg-white p-4 shadow-[0_30px_60px_-24px_rgba(20,26,38,0.35),0_0_0_1px_rgba(20,26,38,0.05)] lg:block">
                <div className="mb-3 flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-primary">
                    <Sparkles className="h-3.5 w-3.5 text-ink" strokeWidth={2.25} />
                  </span>
                  <span className="text-[0.8125rem] font-semibold">Print Assistant</span>
                </div>
                <div className="space-y-2">
                  <Bubble from="you">I need 200 A5 flyers by Saturday</Bubble>
                  <Bubble from="assistant">
                    Three shops near you can print that by Friday. Want to compare
                    their prices?
                  </Bubble>
                </div>
              </div>
            </Stage>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <Stage
              className="h-[38rem] sm:h-[44rem]"
              phoneClassName="left-1/2 top-[13.5rem] w-[16.5rem] -translate-x-1/2 sm:top-[12rem] sm:w-[17.5rem]"
              phone={
                <Phone
                  shot="categories"
                  fallback={stickerRolls}
                  alt="Print categories in the Printdecore app"
                  className="w-full"
                />
              }
            >
              <div className="relative z-10 max-w-[22rem] p-8 sm:p-10">
                <h3 className="type-title text-[1.5rem] sm:text-[1.75rem]">Everything you print</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">
                  Flyers, souvenirs, banners, stickers and more, sorted so you
                  find it fast.
                </p>
              </div>
            </Stage>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
