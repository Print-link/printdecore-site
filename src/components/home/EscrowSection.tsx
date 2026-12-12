/**
 * Paying for an order
 *
 * How a payment really moves, drawn as a flow: you pay through Paystack, and
 * the money goes to the shop's own verified payout account. Underneath, the
 * way back: if the shop turns the order down before printing starts, the
 * payment is refunded automatically. Jobs Printdecore quotes for you are
 * paid to Printdecore instead, which the note at the bottom says.
 *
 * When the section scrolls into view, the arrows draw in turn, then the
 * refund path.
 *
 * (The file keeps its old name so the pages that import it don't change.)
 */

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { BadgeCheck, CreditCard, Lock, RotateCcw, Smartphone } from "lucide-react";
import { Reveal } from "../motion/Reveal";

const DRAW = [0.4, 0, 0.2, 1] as const;

function Node({
  icon,
  step,
  title,
  children,
  tags,
}: {
  icon: ReactNode;
  step: string;
  title: string;
  children: ReactNode;
  tags?: ReactNode;
}) {
  return (
    <div className="relative z-10 flex h-full flex-col rounded-[1.75rem] bg-[#1C2332] p-7 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] lg:p-8">
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary text-ink">{icon}</span>
        <span className="text-sm text-white/45">{step}</span>
      </div>
      <h3 className="type-title mt-7 text-[1.5rem]">{title}</h3>
      <p className="mt-3 leading-relaxed text-white/65">{children}</p>
      {tags && <div className="mt-auto flex flex-wrap gap-2 pt-6">{tags}</div>}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-[0.8125rem] text-white/80">
      {children}
    </span>
  );
}

/** The arrow between two nodes; draws from left to right */
function Arrow({ run, go, delay }: { run: boolean; go: boolean; delay: number }) {
  return (
    <div aria-hidden className="relative hidden w-14 shrink-0 items-center lg:flex xl:w-20">
      <motion.div
        className="h-[2px] w-full origin-left bg-primary"
        initial={{ scaleX: run ? 0 : 1 }}
        animate={go ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.6, ease: DRAW, delay }}
      />
      <motion.span
        className="absolute right-0 h-2.5 w-2.5 rotate-45 border-r-2 border-t-2 border-primary"
        initial={{ opacity: run ? 0 : 1 }}
        animate={go ? { opacity: 1 } : undefined}
        transition={{ duration: 0.2, delay: delay + 0.5 }}
      />
    </div>
  );
}

export function EscrowSection() {
  const reduce = useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const run = !reduce;
  const go = inView || !run;

  return (
    <section className="bg-ink py-24 text-white lg:py-32">
      <div className="shell">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <h2 className="type-headline text-balance text-[clamp(2.25rem,4.6vw,4.25rem)] lg:col-span-7">
            Pay safely, straight to the shop
          </h2>
          <p className="text-lg leading-relaxed text-white/70 lg:col-span-4 lg:col-start-9 lg:self-end">
            You pay through Paystack, and the money goes to the shop's own
            verified account, not to a personal number. If the shop can't
            take your order, you get it back.
          </p>
        </Reveal>

        <div ref={ref} className="mt-16 lg:mt-24">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-0">
                <motion.div
                  className="lg:flex-1"
                  initial={run ? { opacity: 0, y: 20 } : false}
                  animate={go ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.6, ease: DRAW }}
                >
                  <Node
                    icon={<Smartphone className="h-5 w-5" strokeWidth={2} />}
                    step="1"
                    title="You pay at checkout"
                    tags={
                      <>
                        <Tag>
                          <Smartphone className="h-3.5 w-3.5" /> Mobile money
                        </Tag>
                        <Tag>
                          <CreditCard className="h-3.5 w-3.5" /> Card
                        </Tag>
                      </>
                    }
                  >
                    The price is checked again the moment you pay, so you pay
                    what the shop charges today.
                  </Node>
                </motion.div>

                <Arrow run={run} go={go} delay={0.5} />

                <motion.div
                  className="lg:flex-1"
                  initial={run ? { opacity: 0, y: 20 } : false}
                  animate={go ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.6, ease: DRAW, delay: 0.8 }}
                >
                  <Node
                    icon={<Lock className="h-5 w-5" strokeWidth={2} />}
                    step="2"
                    title="Paystack takes the payment"
                    tags={<Tag>Secure checkout</Tag>}
                  >
                    Your card or wallet details go to Paystack, never to the
                    shop or to us.
                  </Node>
                </motion.div>

                <Arrow run={run} go={go} delay={1.3} />

                <motion.div
                  className="lg:flex-1"
                  initial={run ? { opacity: 0, y: 20 } : false}
                  animate={go ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.6, ease: DRAW, delay: 1.6 }}
                >
                  <Node
                    icon={<BadgeCheck className="h-5 w-5" strokeWidth={2} />}
                    step="3"
                    title="The shop is paid and prints"
                    tags={<Tag>Verified payout accounts only</Tag>}
                  >
                    The money goes to the shop's checked payout account. You
                    follow the job in the app, from printing to delivery.
                  </Node>
                </motion.div>
              </div>

              {/* The way back: under the flow on desktop, a card on phones */}
              <div className="relative mt-4 lg:mt-0">
                <motion.div
                  aria-hidden
                  className="absolute -top-8 left-[16.5%] right-[16.5%] hidden h-[6.5rem] rounded-b-[2rem] border-2 border-t-0 border-dashed border-white/25 lg:block"
                  initial={run ? { opacity: 0 } : false}
                  animate={go ? { opacity: 1 } : undefined}
                  transition={{ duration: 0.8, delay: 2.3 }}
                >
                  <span className="absolute -left-[7px] -top-1 h-3 w-3 rotate-45 border-l-2 border-t-2 border-white/40" />
                </motion.div>

                <motion.div
                  className="relative flex items-start gap-3 rounded-[1.5rem] bg-white/[0.06] p-5 lg:mx-auto lg:mt-10 lg:w-fit lg:items-center lg:rounded-full lg:bg-ink lg:px-5 lg:py-3 lg:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                  initial={run ? { opacity: 0, y: 8 } : false}
                  animate={go ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: 0.6, ease: DRAW, delay: 2.6 }}
                >
                  <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-primary lg:mt-0 lg:h-4 lg:w-4" strokeWidth={2.25} />
                  <p className="leading-relaxed text-white/80 lg:text-[0.9375rem]">
                    Shop can't take your order? If it turns it down before
                    printing starts, you're refunded automatically.
                  </p>
                </motion.div>
              </div>
        </div>

        <p className="mt-14 max-w-2xl border-t border-white/10 pt-6 text-[0.9375rem] leading-relaxed text-white/50 lg:mt-20">
          Ordering through a quote? When Printdecore prices a job for you,
          you pay Printdecore, and we handle the order with the shop.
        </p>
      </div>
    </section>
  );
}
