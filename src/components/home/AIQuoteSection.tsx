/**
 * Ask Printy for a quote
 *
 * An animated product illustration of the Print Assistant: the chat with
 * Printy as a clean floating window, and the order it prepares as a card
 * that slides out beside it, expands into the review and confirms as sent.
 * The flow and wording follow the Printdecore app. The steps beside it
 * follow along; choosing one jumps to it.
 * Runs only while on screen; reduced motion shows the draft order.
 */

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUp, ArrowUpRight, Check, Paperclip, Printer } from "lucide-react";
import { Reveal } from "../motion/Reveal";

/* ---------------- Story ---------------- */

const STARTERS = ["Business cards for my shop", "Print my document", "A banner for an event", "Wedding invitations"];
const REPLY = "100, matte please";

type Phase =
  | "welcome" | "tapStarter" | "sent1" | "typing1" | "printy1"
  | "composing" | "sent2" | "typing2" | "draft"
  | "tapReview" | "sheet" | "tapSend" | "done";

const TIMELINE: { phase: Phase; ms: number }[] = [
  { phase: "welcome", ms: 2200 },
  { phase: "tapStarter", ms: 450 },
  { phase: "sent1", ms: 700 },
  { phase: "typing1", ms: 1300 },
  { phase: "printy1", ms: 1300 },
  { phase: "composing", ms: 1500 },
  { phase: "sent2", ms: 650 },
  { phase: "typing2", ms: 1200 },
  { phase: "draft", ms: 2400 },
  { phase: "tapReview", ms: 450 },
  { phase: "sheet", ms: 2800 },
  { phase: "tapSend", ms: 600 },
  { phase: "done", ms: 3000 },
];
const at = (p: Phase) => TIMELINE.findIndex((t) => t.phase === p);

const STEPS: { title: string; body: string; from: Phase }[] = [
  {
    title: "Start with a sentence",
    body: "Tap a suggestion or describe the job in your own words. Attach your file if you have one.",
    from: "welcome",
  },
  {
    title: "Printy asks what's missing",
    body: "Quantity, size, finish or deadline: Printy only asks for what a shop needs to price the job.",
    from: "printy1",
  },
  {
    title: "Review the order",
    body: "Printy puts the order together. Check every detail and choose delivery or pickup before anything is sent.",
    from: "draft",
  },
  {
    title: "Get your price",
    body: "Send it as a quote request. We send you a price, and you only pay if you accept it.",
    from: "tapSend",
  },
];
const stepOf = (i: number) => {
  let s = 0;
  STEPS.forEach((st, k) => { if (i >= at(st.from)) s = k; });
  return s;
};

export function AIQuoteSection() {
  const reduce = !!useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [i, setI] = useState(reduce ? at("draft") : 0);
  const [typed, setTyped] = useState(0);
  const running = inView && !reduce;
  const phase = TIMELINE[i].phase;
  const step = stepOf(i);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % TIMELINE.length), TIMELINE[i].ms);
    return () => window.clearTimeout(t);
  }, [i, running]);

  // Typewriter for the customer's reply
  useEffect(() => {
    if (phase !== "composing") { setTyped(i > at("composing") ? REPLY.length : 0); return; }
    if (typed >= REPLY.length) return;
    const t = window.setTimeout(() => setTyped((n) => n + 1), 70);
    return () => window.clearTimeout(t);
  }, [phase, typed, i]);

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="type-headline text-balance text-[clamp(2.25rem,4.4vw,4rem)]">
            Ask Printy for a quote
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.125rem] leading-relaxed text-ink-muted">
            Printy is the assistant inside the Printdecore app. Describe the
            job in your own words and it prepares the order for you.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          {/* Phone */}
          <Reveal className="order-2 lg:order-1 lg:col-span-8" delay={0.1}>
            <AssistantIllustration phase={phase} index={i} typed={typed} />
          </Reveal>

          {/* Steps */}
          <Reveal className="order-1 lg:order-2 lg:col-span-4" delay={0.05}>
            <ol>
              {STEPS.map((s, k) => {
                const on = k === step;
                return (
                  <li key={s.title} className="border-t border-stock-deep last:border-b">
                    <button
                      onClick={() => setI(at(s.from))}
                      aria-current={on ? "step" : undefined}
                      className="group relative flex w-full gap-5 py-6 text-left"
                    >
                      <span
                        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300 ${
                          on ? "bg-ink text-white" : "bg-stock text-ink-muted group-hover:text-ink"
                        }`}
                      >
                        {k + 1}
                      </span>
                      <span>
                        <span
                          className={`type-title block text-[1.25rem] transition-colors duration-300 ${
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
                              <span className="block max-w-md pt-2 leading-relaxed text-ink-muted">{s.body}</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-sm text-ink-muted">
              Example conversation. Printy can make mistakes, so you review
              everything before it's sent.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- The illustration ---------------- */

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: "spring", stiffness: 260, damping: 30 } as const;

function Avatar({ size = 28 }: { size?: number }) {
  return (
    <span
      className="flex flex-shrink-0 items-center justify-center rounded-full bg-primary text-ink"
      style={{ width: size, height: size }}
    >
      <Printer style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={2.2} />
    </span>
  );
}

function Msg({ me, children }: { me?: boolean; children: ReactNode }) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`flex items-end gap-2.5 ${me ? "justify-end pl-12" : "pr-10"}`}
    >
      {!me && <Avatar size={26} />}
      <span
        className={`rounded-2xl px-3.5 py-2.5 text-[0.9rem] leading-snug ${
          me ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-stock text-ink"
        }`}
      >
        {children}
      </span>
    </motion.div>
  );
}

function Typing() {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      className="flex items-end gap-2.5"
    >
      <Avatar size={26} />
      <span className="flex h-9 items-center gap-1 rounded-2xl rounded-bl-md bg-stock px-3.5" aria-label="Printy is typing">
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="h-1.5 w-1.5 rounded-full bg-ink-muted"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
            transition={{ duration: 1, delay: d * 0.16, repeat: Infinity }}
          />
        ))}
      </span>
    </motion.div>
  );
}

const SPEC_ROWS: [string, string][] = [
  ["Size", "85 × 55 mm"],
  ["Finish", "Matte"],
  ["Paper", "350 gsm"],
  ["Delivery", "East Legon, Accra"],
];

function useWide() {
  const query = "(min-width: 640px)";
  const [wide, setWide] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

function AssistantIllustration({ phase, index, typed }: { phase: Phase; index: number; typed: number }) {
  const wide = useWide();
  const past = (p: Phase) => index >= at(p);
  const welcome = index <= at("tapStarter");
  const cardOut = past("draft");
  const reviewing = past("sheet");
  const done = phase === "done";

  return (
    <div className="relative h-[38rem] overflow-hidden rounded-[32px] bg-stock sm:h-[36rem]">
      {/* Soft light and a faint dot grid, like a design canvas */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 30% 35%, rgba(251,189,35,0.14), transparent 70%), radial-gradient(circle, rgba(20,26,38,0.08) 1px, transparent 1.4px)",
          backgroundSize: "100% 100%, 18px 18px",
        }}
      />

      {/* Chat window */}
      <motion.div
        className="absolute bottom-4 top-4 flex w-[calc(100%-2rem)] flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_40px_80px_-40px_rgba(20,26,38,0.35),0_0_0_1px_rgba(20,26,38,0.06)] sm:bottom-8 sm:top-8 sm:w-[55%]"
        initial={false}
        animate={{ left: wide ? (cardOut ? "3.5%" : "22.5%") : "1rem" }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-stock px-5 py-3.5">
          <Avatar size={34} />
          <div className="leading-tight">
            <p className="font-semibold text-ink">Printy</p>
            <p className="text-[0.8rem] text-ink-muted">Print Assistant</p>
          </div>
        </div>

        {/* Messages */}
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence>
            {welcome && (
              <motion.div
                key="welcome"
                className="absolute inset-0 flex flex-col justify-end px-5 pb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
              >
                <p className="text-[1.15rem] font-semibold tracking-tight text-ink">What can we print for you?</p>
                <p className="mt-1 text-[0.85rem] leading-snug text-ink-muted">
                  Describe the job in your own words, or start with one of these.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2">
                  {STARTERS.map((st, k) => (
                    <motion.span
                      key={st}
                      className="flex items-center justify-between rounded-xl border border-stock-deep px-3.5 py-2.5 text-[0.875rem] text-ink"
                      animate={
                        phase === "tapStarter" && k === 0
                          ? { scale: 0.98, backgroundColor: "#F3F4F6" }
                          : { scale: 1, backgroundColor: "#FFFFFF" }
                      }
                      transition={{ duration: 0.15 }}
                    >
                      {st}
                      <ArrowUpRight className="h-4 w-4 text-ink-muted" />
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!welcome && (
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-5 pb-4">
              <AnimatePresence initial={false}>
                <Msg me key="m1">Business cards for my shop</Msg>
                {phase === "typing1" && <Typing key="t1" />}
                {past("printy1") && (
                  <Msg key="p1">Happy to help. How many do you need, and would you like a matte or gloss finish?</Msg>
                )}
                {past("sent2") && <Msg me key="m2">{REPLY}</Msg>}
                {phase === "typing2" && <Typing key="t2" />}
                {past("draft") && (
                  <Msg key="p2">Here's your order. Check it and send it when you're ready.</Msg>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="border-t border-stock px-4 py-3">
          <div className="flex items-center gap-2 rounded-full border border-stock-deep py-1.5 pl-4 pr-1.5">
            <Paperclip className="h-4 w-4 flex-shrink-0 text-ink-muted" />
            <span className="min-w-0 flex-1 truncate text-[0.9rem]">
              {phase === "composing" && typed > 0 ? (
                <span className="text-ink">
                  {REPLY.slice(0, typed)}
                  <span className="ml-0.5 inline-block h-4 w-px translate-y-[3px] bg-ink" />
                </span>
              ) : (
                <span className="text-ink-muted">Message Printy</span>
              )}
            </span>
            <span
              className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                phase === "composing" && typed > 0 ? "bg-ink text-white" : "bg-stock text-ink-muted"
              }`}
            >
              <ArrowUp className="h-4 w-4" />
            </span>
          </div>
        </div>
      </motion.div>

      {/* Order card: slides out, expands into the review, then confirms */}
      <div className="pointer-events-none absolute inset-x-6 bottom-8 flex items-end sm:inset-y-0 sm:left-auto sm:right-[3.5%] sm:w-[39%] sm:items-center">
      <AnimatePresence>
        {cardOut && (
          <motion.div
            key="order"
            layout
            className="w-full overflow-hidden rounded-[20px] bg-white shadow-[0_40px_80px_-30px_rgba(20,26,38,0.45),0_0_0_1px_rgba(20,26,38,0.06)]"
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, transition: { duration: 0.3 } }}
            transition={{ ...SPRING, delay: 0.35 }}
          >
            <motion.div layout="position" className="p-5">
              <p className="text-[0.75rem] font-medium text-ink-muted">
                {reviewing ? "Review order" : "Order summary"}
              </p>
              <p className="mt-1 text-[1.05rem] font-semibold tracking-tight text-ink">100 × Business cards</p>

              <AnimatePresence initial={false} mode="popLayout">
                {!reviewing ? (
                  <motion.p
                    key="chips"
                    className="mt-1.5 text-[0.85rem] leading-snug text-ink-muted"
                    exit={{ opacity: 0 }}
                  >
                    85 × 55 mm · Matte · 350 gsm · Delivery
                  </motion.p>
                ) : (
                  <motion.dl
                    key="rows"
                    className="mt-3 text-[0.85rem]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                  >
                    {SPEC_ROWS.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-t border-stock py-2">
                        <dt className="text-ink-muted">{k}</dt>
                        <dd className="text-right font-medium text-ink">{v}</dd>
                      </div>
                    ))}
                  </motion.dl>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div layout="position" className="border-t border-stock bg-[#FAFAFB] p-5">
              <div className="flex items-center justify-between gap-3">
                <span>
                  <span className="block text-[0.75rem] text-ink-muted">Price</span>
                  <span className="block whitespace-nowrap font-semibold text-ink">Quote on request</span>
                </span>
                {!reviewing && (
                  <motion.span
                    className="whitespace-nowrap rounded-full bg-primary px-4 py-2 text-[0.85rem] font-semibold text-ink"
                    animate={phase === "tapReview" ? { scale: 0.93 } : { scale: 1 }}
                    transition={{ duration: 0.15 }}
                  >
                    Review &amp; send
                  </motion.span>
                )}
              </div>
              {reviewing && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 }}
                >
                  <p className="mt-3 text-[0.8rem] leading-snug text-ink-muted">
                    We'll send you a price. You only pay if you accept it. Nothing is charged now.
                  </p>
                  <motion.span
                    className={`mt-4 flex h-11 items-center justify-center gap-2 rounded-full text-[0.9rem] font-semibold transition-colors duration-300 ${
                      done ? "bg-emerald-600 text-white" : "bg-ink text-white"
                    }`}
                    animate={phase === "tapSend" ? { scale: 0.96 } : { scale: 1 }}
                    transition={{ duration: 0.15 }}
                  >
                    {done ? (
                      <>
                        <Check className="h-4 w-4" /> Request sent
                      </>
                    ) : (
                      "Request a quote"
                    )}
                  </motion.span>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {/* Notification */}
      <AnimatePresence>
        {done && (
          <motion.div
            key="toast"
            className="absolute left-6 right-6 top-6 flex items-center gap-3 rounded-2xl bg-white/90 p-3.5 shadow-[0_20px_40px_-20px_rgba(20,26,38,0.4),0_0_0_1px_rgba(20,26,38,0.06)] backdrop-blur sm:left-[6%] sm:right-auto sm:w-[46%]"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ ...SPRING, delay: 0.5 }}
          >
            <Avatar size={30} />
            <span className="min-w-0 text-[0.85rem] leading-snug">
              <span className="block font-semibold text-ink">Request sent</span>
              <span className="block text-ink-muted">We're preparing your quote.</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
