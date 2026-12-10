/**
 * Product tour
 *
 * Four things you do in the app. The list on the left advances on its own
 * with a progress line under the active item; choosing an item stops the
 * auto-advance. The phone on the right crossfades to the matching screen.
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Phone, PhoneScreen, getShot, type ShotName } from "../brand/Devices";
import { Reveal } from "../motion/Reveal";
import customerPhone from "../../assets/optimized/customer-phone.webp";
import officePrint from "../../assets/optimized/office-print.webp";
import businessOwner from "../../assets/optimized/business-owner.webp";
import courier from "../../assets/optimized/courier.webp";

const STEPS: {
  title: string;
  body: string;
  shot: ShotName;
  fallback: string;
  alt: string;
}[] = [
  {
    title: "Find a shop and see its prices",
    body: "Browse verified print shops near you, compare what they charge and pick the one that suits the job.",
    shot: "shop",
    fallback: customerPhone,
    alt: "A print shop's services and prices in the app",
  },
  {
    title: "Not sure what to order? Ask for a quote",
    body: "Print Assistant asks what you need, takes your file and sends the request to shops for a price.",
    shot: "assistant",
    fallback: officePrint,
    alt: "Print Assistant request form in the app",
  },
  {
    title: "Talk to the shop directly",
    body: "Agree on colours, paper and timing in the chat, before and after you place the order.",
    shot: "chat",
    fallback: businessOwner,
    alt: "A chat with a print shop in the app",
  },
  {
    title: "Follow it to your door",
    body: "See when your job is printed and on its way, or choose to pick it up yourself.",
    shot: "tracking",
    fallback: courier,
    alt: "Order tracking in the app",
  },
];

const STEP_MS = 6000;

export function ProductTour() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView({ threshold: 0.35 });
  const running = auto && inView && !reduce;
  const step = STEPS[active];

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % STEPS.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [active, running]);

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="type-headline text-balance text-[clamp(2.25rem,4.4vw,4rem)]">
            The whole print job, in one app
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.125rem] leading-relaxed text-ink-muted">
            From choosing a shop to receiving the box, every step happens in
            Printdecore.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <ol className="flex flex-col">
              {STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.title} className="border-t border-stock-deep last:border-b">
                    <button
                      onClick={() => {
                        setAuto(false);
                        setActive(i);
                      }}
                      aria-current={on ? "step" : undefined}
                      className="group relative w-full py-6 text-left"
                    >
                      <span
                        className={`type-title block text-[1.3rem] transition-colors duration-300 ${
                          on ? "text-ink" : "text-ink-muted group-hover:text-ink-soft"
                        }`}
                      >
                        {s.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            className="block overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <span className="block max-w-md pt-2 leading-relaxed text-ink-muted">
                              {s.body}
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {on && (
                        <span className="absolute inset-x-0 -top-px h-[2px] overflow-hidden" aria-hidden>
                          <span
                            key={`${active}-${running}`}
                            className="block h-full origin-left bg-ink"
                            style={{
                              transform: running ? undefined : "scaleX(1)",
                              animation: running ? `pd-tour ${STEP_MS}ms linear forwards` : undefined,
                            }}
                          />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.15}>
            <div className="relative flex items-center justify-center overflow-hidden rounded-[32px] bg-stock px-6 py-12 sm:py-16">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 55% at 50% 40%, rgba(251,189,35,0.18), transparent 70%)",
                }}
              />
              <Phone
                shot={step.shot}
                fallback={step.fallback}
                alt={step.alt}
                className="relative w-[62%] max-w-[18rem]"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={step.shot}
                    className="absolute inset-0"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <PhoneScreen src={getShot(step.shot)} fallback={step.fallback} alt={step.alt} />
                  </motion.div>
                </AnimatePresence>
              </Phone>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@keyframes pd-tour { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  );
}
