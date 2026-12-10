/**
 * Ask Printy for a quote
 *
 * A faithful, animated replay of the Print Assistant screen in the
 * Printdecore iOS app: the welcome with suggestions, the chat with Printy,
 * the draft order card, the Review Order sheet and the "Request Sent" card.
 * The steps beside the phone follow along; choosing one jumps to it.
 * Runs only while on screen; reduced motion shows the draft order.
 */

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUp, ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Plus, Printer } from "lucide-react";
import { Phone } from "../brand/Devices";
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

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Phone */}
          <Reveal className="order-2 lg:order-1 lg:col-span-7" delay={0.1}>
            <div className="relative flex items-center justify-center overflow-hidden rounded-[32px] bg-stock px-4 py-10 sm:px-6 sm:py-16">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "radial-gradient(60% 55% at 50% 40%, rgba(251,189,35,0.16), transparent 70%)" }}
              />
              <Phone shot="assistant" fallback="" alt="" className="relative w-[88%] max-w-[19.5rem] sm:w-[70%]">
                <AssistantScreen phase={phase} index={i} typed={typed} />
              </Phone>
            </div>
          </Reveal>

          {/* Steps */}
          <Reveal className="order-1 lg:order-2 lg:col-span-5" delay={0.05}>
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

/* ---------------- The iOS screen ---------------- */

const IOS_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "Archivo Variable", system-ui, sans-serif';
const AMBER = "#B45309"; // the app's accent colour
const GRAY5 = "#E5E5EA";
const GRAY6 = "#F2F2F7";
const SPRING = { type: "spring", stiffness: 380, damping: 34 } as const;

function Avatar({ size = 20 }: { size?: number }) {
  return (
    <span
      className="flex flex-shrink-0 items-center justify-center rounded-full bg-primary text-black"
      style={{ width: size, height: size }}
    >
      <Printer style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={2.4} />
    </span>
  );
}

function Msg({ me, name, children }: { me?: boolean; name?: boolean; children: ReactNode }) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={SPRING}
      className={`flex items-end gap-1.5 ${me ? "justify-end pl-10" : "pr-10"} ${name ? "pt-1.5" : ""}`}
    >
      {!me && (name ? <Avatar /> : <span className="w-5 flex-shrink-0" />)}
      <span className="flex flex-col">
        {!me && name && <span className="mb-0.5 pl-2 text-[9px] text-[#5A5A56]">Printy</span>}
        <span
          className="rounded-[14px] px-2.5 py-[6px] text-[11.5px] leading-[1.35]"
          style={me ? { background: AMBER, color: "#fff" } : { background: GRAY5, color: "#121212" }}
        >
          {children}
        </span>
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
      className="flex items-end gap-1.5 pt-1.5"
    >
      <Avatar />
      <span className="flex h-7 items-center gap-[3px] rounded-[14px] px-3" style={{ background: GRAY5 }}>
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="h-[5px] w-[5px] rounded-full bg-[#8E8E93]"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.1, delay: d * 0.18, repeat: Infinity }}
          />
        ))}
      </span>
    </motion.div>
  );
}

function AssistantScreen({ phase, index, typed }: { phase: Phase; index: number; typed: number }) {
  const past = (p: Phase) => index >= at(p);
  const welcome = index <= at("tapStarter");
  const sheetOpen = phase === "sheet" || phase === "tapSend";

  return (
    <div className="absolute inset-0 flex flex-col bg-white text-[#121212]" style={{ fontFamily: IOS_FONT }}>
      {/* Status bar */}
      <div className="flex h-[7%] flex-shrink-0 items-end justify-between px-[9%] pb-1 text-[10px] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="flex h-[7px] items-end gap-[1.5px]" aria-hidden>
            {[3, 4.5, 6, 7].map((h) => <span key={h} className="w-[2px] rounded-[1px] bg-black" style={{ height: h }} />)}
          </span>
          <span className="relative ml-0.5 h-[8px] w-[15px] rounded-[2.5px] border border-black/40 p-[1px]" aria-hidden>
            <span className="block h-full w-[78%] rounded-[1px] bg-black" />
          </span>
        </span>
      </div>

      {/* Navigation bar */}
      <div className="flex h-[6.5%] flex-shrink-0 items-center border-b border-black/[0.06] px-2">
        <ChevronLeft className="h-4 w-4" style={{ color: AMBER }} strokeWidth={2.6} />
        <span className="flex-1 text-center text-[12px] font-semibold">Print Assistant</span>
        <span className="w-4" />
      </div>

      {/* Conversation */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence>
          {welcome && (
            <motion.div
              key="welcome"
              className="absolute inset-0 flex flex-col items-center px-3 pt-[12%] text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
            >
              <Avatar size={38} />
              <p className="mt-2.5 text-[14px] font-semibold leading-tight">What can we print for you?</p>
              <p className="mt-1.5 px-1 text-[10px] leading-[1.4] text-[#5A5A56]">
                Describe the job in your own words. Printy finds the product, prices it and prepares the
                order. You review everything before it's sent.
              </p>
              <div className="mt-4 w-full space-y-1.5">
                {STARTERS.map((s, k) => (
                  <motion.div
                    key={s}
                    className="flex h-[30px] items-center justify-between rounded-[8px] px-2.5 text-[10.5px]"
                    style={{ background: GRAY6 }}
                    animate={phase === "tapStarter" && k === 0 ? { scale: 0.97, backgroundColor: GRAY5 } : { scale: 1, backgroundColor: GRAY6 }}
                    transition={{ duration: 0.15 }}
                  >
                    {s}
                    <ArrowUpRight className="h-3 w-3 text-[#8C8C87]" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!welcome && (
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 px-2.5 pb-2">
            <AnimatePresence initial={false}>
              <Msg me key="m1">Business cards for my shop</Msg>
              {phase === "typing1" && <Typing key="t1" />}
              {past("printy1") && (
                <Msg name key="p1">Happy to help. How many cards do you need, and would you like a matte or gloss finish?</Msg>
              )}
              {past("sent2") && <Msg me key="m2">{REPLY}</Msg>}
              {phase === "typing2" && <Typing key="t2" />}
              {past("draft") && (
                <Msg name key="p2">Here's your order. Check it and send it when you're ready.</Msg>
              )}
              {past("draft") && (
                <motion.div
                  key="draft"
                  layout="position"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...SPRING, delay: 0.25 }}
                  className="ml-[26px] mt-1 overflow-hidden rounded-[11px]"
                  style={{ background: GRAY6 }}
                >
                  <div className="px-2.5 pb-2 pt-2">
                    <p className="text-[8.5px] font-semibold tracking-wide text-[#5A5A56]">ORDER SUMMARY</p>
                    <p className="mt-0.5 text-[12px] font-semibold">100 × Business Cards</p>
                    <p className="mt-0.5 text-[10px] leading-[1.35] text-[#5A5A56]">
                      85 × 55 mm · Matte · 350 gsm · Delivery
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-black/[0.08] px-2.5 py-2">
                    <span className="text-[11px] font-semibold">Quote on Request</span>
                    <motion.span
                      className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-black"
                      animate={phase === "tapReview" ? { scale: 0.92 } : { scale: 1 }}
                      transition={{ duration: 0.15 }}
                    >
                      Review &amp; Send
                    </motion.span>
                  </div>
                </motion.div>
              )}
              {phase === "done" && (
                <motion.div
                  key="sent"
                  layout="position"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...SPRING, delay: 0.35 }}
                  className="mt-2 flex items-center gap-2 rounded-[10px] px-2.5 py-2"
                  style={{ background: GRAY6 }}
                >
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 fill-[#0E7A45] text-white" />
                  <span className="flex-1">
                    <span className="block text-[11px] font-semibold">Request Sent</span>
                    <span className="block text-[9.5px] text-[#5A5A56]">We'll notify you when there's an update.</span>
                  </span>
                  <ChevronRight className="h-3 w-3 text-[#8C8C87]" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="flex-shrink-0 border-t border-black/[0.06] bg-[#F9F9F9] px-2 pb-[9%] pt-1.5">
        <div className="flex items-end gap-1.5">
          <span className="flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-full bg-[#E9E9EB]">
            <Plus className="h-3 w-3 text-[#5A5A56]" strokeWidth={2.6} />
          </span>
          <span className="flex min-h-[24px] flex-1 items-center rounded-[12px] border border-[#D1D1D6] bg-white pl-2.5 pr-[3px]">
            <span className="flex-1 truncate text-[10.5px]">
              {phase === "composing" && typed > 0 ? (
                REPLY.slice(0, typed)
              ) : (
                <span className="text-[#C4C4C7]">Message</span>
              )}
            </span>
            <span
              className="flex h-[18px] w-[18px] items-center justify-center rounded-full"
              style={{ background: phase === "composing" && typed > 0 ? AMBER : "#C7C7CC" }}
            >
              <ArrowUp className="h-2.5 w-2.5 text-white" strokeWidth={3} />
            </span>
          </span>
        </div>
        <p className="mt-1 text-center text-[7.5px] text-[#8C8C87]">
          Printy can make mistakes. You review everything before it's sent.
        </p>
      </div>

      {/* Review Order sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div
              key="scrim"
              className="absolute inset-0 bg-black/25"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              key="sheet"
              className="absolute inset-x-0 bottom-0 top-[9%] flex flex-col overflow-hidden rounded-t-[14px]"
              style={{ background: GRAY6 }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
            >
              <div className="mx-auto mt-1.5 h-[3px] w-8 rounded-full bg-black/20" />
              <div className="flex items-center px-3 py-2">
                <span className="w-12 text-[11px]" style={{ color: AMBER }}>Cancel</span>
                <span className="flex-1 text-center text-[12px] font-semibold">Review Order</span>
                <span className="w-12" />
              </div>
              <div className="flex-1 space-y-2.5 px-3 text-[10.5px]">
                <FormSection header="ORDER SUMMARY">
                  <p className="px-2.5 py-1.5 text-[11.5px] font-semibold">100 × Business Cards</p>
                  <Row k="Size" v="85 × 55 mm" />
                  <Row k="Finish" v="Matte" />
                  <Row k="Paper" v="350 gsm" last />
                </FormSection>
                <FormSection header="DELIVERY">
                  <Row k="Deliver to" v="East Legon, Accra" />
                  <Row k="Phone" v="024 ••• ••12" last />
                </FormSection>
                <FormSection
                  footer="We'll send you a price for this. You only pay if you accept it. Nothing is charged now."
                >
                  <div className="flex justify-between px-2.5 py-1.5 font-semibold">
                    <span>Price</span>
                    <span>Quote on Request</span>
                  </div>
                </FormSection>
              </div>
              <div className="bg-[#F9F9F9] px-3 pb-[10%] pt-2">
                <motion.div
                  className="flex h-8 items-center justify-center rounded-[10px] bg-primary text-[11.5px] font-semibold text-black"
                  animate={phase === "tapSend" ? { scale: 0.96, opacity: 0.85 } : { scale: 1, opacity: 1 }}
                  transition={{ duration: 0.15 }}
                >
                  Request a Quote
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FormSection({ header, footer, children }: { header?: string; footer?: string; children: ReactNode }) {
  return (
    <div>
      {header && <p className="px-2.5 pb-1 text-[8.5px] text-[#6C6C70]">{header}</p>}
      <div className="overflow-hidden rounded-[9px] bg-white">{children}</div>
      {footer && <p className="px-2.5 pt-1 text-[8.5px] leading-[1.35] text-[#6C6C70]">{footer}</p>}
    </div>
  );
}

function Row({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <div className={`ml-2.5 flex justify-between py-1.5 pr-2.5 ${last ? "" : "border-b border-black/[0.07]"}`}>
      <span className="text-[#5A5A56]">{k}</span>
      <span>{v}</span>
    </div>
  );
}
