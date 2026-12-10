/**
 * Escrow
 *
 * How a payment moves, drawn as the four stops it makes.
 * When the section scrolls into view, a marker travels the track once.
 */

import { Reveal } from "../motion/Reveal";
import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const STAGES = [
  { title: "You pay", body: "Card, mobile money or bank transfer, through Paystack." },
  { title: "We hold it", body: "The money waits in escrow. The shop can see it's there." },
  { title: "Shop prints and delivers", body: "You follow the job and check the prints when they arrive." },
  { title: "Shop gets paid", body: "Payment is released once you confirm. Problems go to our support team first." },
];

export function EscrowSection() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.35, triggerOnce: true });
  const run = inView && !reduce;

  return (
    <section className="bg-ink py-24 text-white lg:py-32">
      <div className="shell">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)] lg:col-span-7">
            The shop only gets paid when you're happy with the prints
          </h2>
          <p className="text-lg leading-relaxed text-white/70 lg:col-span-4 lg:col-start-9 lg:self-end">
            Every order is protected by escrow. If a job isn't what you
            ordered, raise it in the app and we'll step in before any money
            moves.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-16 lg:mt-24">
          {/* Track: horizontal on desktop, vertical on mobile */}
          <div aria-hidden className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-white/15 lg:left-3 lg:right-3 lg:top-[11px] lg:bottom-auto lg:h-[2px] lg:w-auto">
            <motion.div
              className="h-full w-full origin-top bg-primary lg:origin-left"
              initial={{ scaleX: reduce ? 1 : 0, scaleY: reduce ? 1 : 0 }}
              animate={run || reduce ? { scaleX: 1, scaleY: 1 } : {}}
              transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {STAGES.map((s, i) => (
              <li key={s.title} className="relative pl-12 lg:pl-0 lg:pt-14">
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white/30 bg-ink"
                  animate={
                    run || reduce
                      ? { borderColor: "#FBBD23", backgroundColor: "#FBBD23" }
                      : {}
                  }
                  transition={{ duration: 0.3, delay: 0.2 + (i / 3) * 2.2 }}
                />
                <p className="text-sm text-white/50">Step {i + 1}</p>
                <h3 className="type-title mt-1 text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
