/**
 * Ask Printy for a quote
 *
 * An animated walkthrough of requesting a quote from Printy, the
 * Printdecore assistant. One story plays across the section:
 *   1. a request types itself into the prompt bar and is sent,
 *   2. card one: the request appears as a chat; Printy asks what's missing,
 *   3. card two: a sheet "prints" while Printy matches and prices the job,
 *   4. card three: the order summary fills in and is sent.
 * Then the next example starts. It only runs while the section is on
 * screen; with reduced motion it shows the finished first example.
 */

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUp, Check, Loader2, Paperclip, Printer } from "lucide-react";
import { Reveal } from "../motion/Reveal";

interface Scenario {
  prompt: string;
  question: string;
  answer: string;
  product: string;
  rows: [string, string][];
  price: string;
}

const SCENARIOS: Scenario[] = [
  {
    prompt: "100 business cards for my salon",
    question: "Lovely. Matte or gloss finish?",
    answer: "Matte, please",
    product: "Business cards",
    rows: [
      ["Size", "85 × 55 mm"],
      ["Quantity", "100"],
      ["Finish", "Matte, 350 gsm"],
      ["Delivery", "East Legon"],
    ],
    price: "GH₵ 150.00",
  },
  {
    prompt: "A banner for our church harvest on Sunday",
    question: "What size do you need it?",
    answer: "3 by 1 metres",
    product: "Flex banner",
    rows: [
      ["Size", "3 × 1 m"],
      ["Material", "Flex, eyelets"],
      ["Ready by", "Saturday"],
      ["Pickup", "Adum, Kumasi"],
    ],
    price: "GH₵ 260.00",
  },
  {
    prompt: "Wedding invitations, 80 guests",
    question: "Do you have a design, or should a shop design it?",
    answer: "I'll attach mine",
    product: "Wedding invitations",
    rows: [
      ["Size", "A5, folded"],
      ["Quantity", "80"],
      ["Paper", "Pearl card, 300 gsm"],
      ["File", "invite-final.pdf"],
    ],
    price: "GH₵ 640.00",
  },
];

/* Phases after the prompt has been typed, with how long each one holds */
const PHASES = [
  { name: "sent", ms: 700 },
  { name: "thinking", ms: 1100 },
  { name: "question", ms: 1000 },
  { name: "answer", ms: 800 },
  { name: "matching", ms: 1300 },
  { name: "pricing", ms: 1500 },
  { name: "summary", ms: 1500 },
  { name: "priced", ms: 1500 },
  { name: "done", ms: 2800 },
] as const;
type Phase = "typing" | (typeof PHASES)[number]["name"];
const ORDER: Phase[] = ["typing", ...PHASES.map((p) => p.name)];
const reached = (phase: Phase, target: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(target);

const EASE = [0.22, 1, 0.36, 1] as const;

function useQuoteStory(running: boolean, reduce: boolean) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>(reduce ? "done" : "typing");
  const [typed, setTyped] = useState(reduce ? SCENARIOS[0].prompt.length : 0);
  const scenario = SCENARIOS[index];

  // Typewriter
  useEffect(() => {
    if (!running || phase !== "typing") return;
    if (typed >= scenario.prompt.length) {
      const t = window.setTimeout(() => setPhase("sent"), 450);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setTyped((n) => n + 1), 38 + Math.random() * 40);
    return () => window.clearTimeout(t);
  }, [running, phase, typed, scenario.prompt.length]);

  // Phase clock
  useEffect(() => {
    if (!running || phase === "typing") return;
    const i = PHASES.findIndex((p) => p.name === phase);
    const t = window.setTimeout(() => {
      if (i === PHASES.length - 1) {
        setIndex((n) => (n + 1) % SCENARIOS.length);
        setTyped(0);
        setPhase("typing");
      } else {
        setPhase(PHASES[i + 1].name);
      }
    }, PHASES[i].ms);
    return () => window.clearTimeout(t);
  }, [running, phase]);

  return { scenario, index, phase, typed };
}

export function AIQuoteSection() {
  const reduce = !!useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.25 });
  const { scenario, index, phase, typed } = useQuoteStory(inView && !reduce, reduce);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div className="shell">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <h2 className="type-headline text-balance text-[clamp(2.25rem,4.4vw,4rem)] lg:col-span-7">
            Ask for a quote the way you'd ask a person
          </h2>
          <div className="space-y-4 text-[1.05rem] leading-relaxed text-white/65 lg:col-span-4 lg:col-start-9">
            <p>
              Printy, the Printdecore assistant, understands plain
              descriptions. Tell it what you need and it finds the product,
              asks about anything missing, prices the job and prepares the
              order.
            </p>
            <p>You review everything before anything is sent.</p>
          </div>
        </Reveal>

        {/* Prompt bar */}
        <Reveal className="mx-auto mt-16 flex max-w-[44rem] items-center gap-4 lg:mt-24" delay={0.1}>
          <span className="hidden h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-primary text-ink shadow-[0_0_0_6px_rgba(255,255,255,0.06)] sm:flex">
            <Printer className="h-6 w-6" />
          </span>
          <PromptBar
            text={scenario.prompt.slice(0, typed)}
            typing={phase === "typing"}
            sent={reached(phase, "sent")}
          />
        </Reveal>
        <p className="mt-4 text-center text-sm text-white/40">Example conversation</p>

        {/* The three stages */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-16">
          <Stage
            title="Describe it."
            body="Type what you need in your own words and attach your file."
            delay={0}
          >
            <ChatStage scenario={scenario} phase={phase} key={`chat-${index}`} />
          </Stage>
          <Stage
            title="Printy works it out."
            body="It matches the job to a product, asks what's missing and gets a price."
            delay={0.08}
          >
            <PrintStage phase={phase} key={`print-${index}`} />
          </Stage>
          <Stage
            title="Review and send."
            body="Check the order, choose delivery or pickup, and send it when you're happy."
            delay={0.16}
          >
            <SummaryStage scenario={scenario} phase={phase} key={`sum-${index}`} />
          </Stage>
        </div>
      </div>

      <style>{`
        @property --pd-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
        @keyframes pd-spin { to { --pd-angle: 360deg; } }
        .pd-cmyk-ring {
          background: conic-gradient(from var(--pd-angle), #009FE3, #E6007E, #FBBD23, #ffffff, #009FE3);
          animation: pd-spin 6s linear infinite;
        }
        @keyframes pd-caret { 50% { opacity: 0; } }
        @keyframes pd-dot { 0%, 80%, 100% { opacity: .25; transform: translateY(0); } 40% { opacity: 1; transform: translateY(-3px); } }
        @media (prefers-reduced-motion: reduce) { .pd-cmyk-ring { animation: none; } }
      `}</style>
    </section>
  );
}

function PromptBar({ text, typing, sent }: { text: string; typing: boolean; sent: boolean }) {
  return (
    <div className="relative min-w-0 flex-1">
      {/* Glow */}
      <div aria-hidden className="pd-cmyk-ring absolute -inset-[3px] rounded-full opacity-60 blur-md" />
      <div className="pd-cmyk-ring relative rounded-full p-[1.5px]">
        <div className="flex h-14 items-center gap-3 rounded-full bg-[#0d1119] pl-5 pr-2 sm:pl-6">
          <span className="min-w-0 flex-1 truncate text-[0.95rem] text-white sm:text-[1.02rem]" aria-live="off">
            {text || <span className="text-white/40">Ask Printy for a quote…</span>}
            {typing && (
              <span
                aria-hidden
                className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-white"
                style={{ animation: "pd-caret 1s steps(1) infinite" }}
              />
            )}
          </span>
          <Paperclip className="h-5 w-5 flex-shrink-0 text-white/40" aria-hidden />
          <motion.span
            aria-hidden
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-ink"
            animate={sent ? { scale: [1, 0.86, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <ArrowUp className="h-5 w-5" />
          </motion.span>
        </div>
      </div>
    </div>
  );
}

function Stage({
  title,
  body,
  delay,
  children,
}: {
  title: string;
  body: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <Reveal delay={delay} className="flex flex-col overflow-hidden rounded-[24px] bg-white/[0.04] ring-1 ring-inset ring-white/10">
      <div className="relative h-[19rem] overflow-hidden">{children}</div>
      <p className="px-6 pb-7 pt-2 leading-relaxed text-white/55">
        <span className="font-semibold text-white">{title}</span> {body}
      </p>
    </Reveal>
  );
}

/* ---------- Stage 1: the conversation ---------- */

function Bubble({ side, children }: { side: "me" | "printy"; children: ReactNode }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`flex ${side === "me" ? "justify-end" : "items-end gap-2"}`}
    >
      {side === "printy" && (
        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-ink">
          <Printer className="h-3.5 w-3.5" />
        </span>
      )}
      <span
        className={`max-w-[80%] rounded-[18px] px-3.5 py-2.5 text-[0.92rem] leading-snug ${
          side === "me" ? "rounded-br-md bg-primary text-ink" : "rounded-bl-md bg-white/10 text-white"
        }`}
      >
        {children}
      </span>
    </motion.div>
  );
}

function ChatStage({ scenario, phase }: { scenario: Scenario; phase: Phase }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-end gap-2.5 p-5">
      <AnimatePresence initial={false}>
        {reached(phase, "sent") && (
          <Bubble side="me" key="p">
            {scenario.prompt}
          </Bubble>
        )}
        {phase === "thinking" && (
          <motion.div
            key="dots"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            className="flex items-end gap-2"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-ink">
              <Printer className="h-3.5 w-3.5" />
            </span>
            <span className="flex gap-1 rounded-[18px] rounded-bl-md bg-white/10 px-3.5 py-3" aria-label="Printy is typing">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-white"
                  style={{ animation: `pd-dot 1.1s ${d * 0.15}s infinite` }}
                />
              ))}
            </span>
          </motion.div>
        )}
        {reached(phase, "question") && (
          <Bubble side="printy" key="q">
            {scenario.question}
          </Bubble>
        )}
        {reached(phase, "answer") && (
          <Bubble side="me" key="a">
            {scenario.answer}
          </Bubble>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Stage 2: the sheet being printed ---------- */

function PrintStage({ phase }: { phase: Phase }) {
  const working = phase === "matching" || phase === "pricing";
  const finished = reached(phase, "summary");
  const label = phase === "matching"
    ? "Finding the right product"
    : phase === "pricing"
      ? "Pricing with shops near you"
      : finished
        ? "Ready for you to review"
        : "Waiting for your request";

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Halftone field */}
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: working ? 0.9 : 0.35,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.28) 1px, transparent 1.5px)",
          backgroundSize: "11px 11px",
          WebkitMaskImage: "radial-gradient(closest-side, #000 30%, transparent 100%)",
          maskImage: "radial-gradient(closest-side, #000 30%, transparent 100%)",
        }}
      />

      {/* Sheet */}
      <div className="relative h-[11.5rem] w-[8.75rem] overflow-hidden rounded-[10px] bg-[#232a38] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
        <span className="absolute right-0 top-0 h-6 w-6 rounded-bl-[8px] bg-[#2e3647]" aria-hidden />
        <div className="space-y-2.5 p-4 pt-6">
          {[70, 92, 55, 88, 64, 80, 45].map((w, i) => (
            <motion.span
              key={i}
              className="block h-[6px] rounded-full"
              style={{ width: `${w}%` }}
              initial={false}
              animate={{
                backgroundColor: reached(phase, "pricing") || finished
                  ? i % 3 === 0 ? "#FBBD23" : "rgba(255,255,255,0.55)"
                  : "rgba(255,255,255,0.14)",
              }}
              transition={{ duration: 0.3, delay: working ? i * 0.12 : 0 }}
            />
          ))}
        </div>
        {/* Print head pass */}
        {working && (
          <motion.span
            aria-hidden
            className="absolute inset-x-0 h-10 bg-gradient-to-b from-transparent via-[#009FE3]/40 to-transparent"
            initial={{ top: "-20%" }}
            animate={{ top: "110%" }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
          />
        )}
      </div>

      {/* Status pill */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#0d1119] px-3.5 py-1.5 text-[0.8rem] text-white/80 ring-1 ring-white/15">
        {working ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
        ) : finished ? (
          <Check className="h-3.5 w-3.5 text-emerald-400" />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Stage 3: the order summary ---------- */

function SummaryStage({ scenario, phase }: { scenario: Scenario; phase: Phase }) {
  const show = reached(phase, "summary");
  const priced = reached(phase, "priced");
  const done = phase === "done";

  return (
    <div className="absolute inset-0 flex items-center justify-center p-5">
      <motion.div
        className="w-full max-w-[17rem] rounded-[18px] p-4 text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)]"
        initial={false}
        animate={show ? { opacity: 1, y: 0, scale: 1, backgroundColor: "#ffffff" } : { opacity: 1, y: 6, scale: 0.98, backgroundColor: "rgba(255,255,255,0.06)" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {!show ? (
          <div aria-hidden className="space-y-3 py-1">
            <span className="block h-2 w-1/3 rounded-full bg-white/15" />
            <span className="block h-3 w-2/3 rounded-full bg-white/20" />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex justify-between">
                <span className="h-2 w-1/4 rounded-full bg-white/10" />
                <span className="h-2 w-1/3 rounded-full bg-white/10" />
              </span>
            ))}
            <span className="mt-2 block h-10 rounded-full bg-white/10" />
          </div>
        ) : (
        <>
        <p className="text-[0.75rem] font-medium text-ink-muted">Order summary</p>
        <p className="type-title mt-0.5 text-[1.05rem]">{show ? scenario.product : " "}</p>
        <dl className="mt-3 space-y-1.5 text-[0.8rem]">
          {scenario.rows.map(([k, v], i) => (
            <motion.div
              key={k}
              className="flex justify-between gap-3"
              initial={false}
              animate={{ opacity: show ? 1 : 0, x: show ? 0 : -6 }}
              transition={{ duration: 0.35, delay: show ? i * 0.18 : 0 }}
            >
              <dt className="text-ink-muted">{k}</dt>
              <dd className="truncate font-medium">{v}</dd>
            </motion.div>
          ))}
        </dl>
        <div className="mt-3 flex items-baseline justify-between border-t border-stock-deep pt-3">
          <span className="text-[0.8rem] text-ink-muted">Total</span>
          <motion.span
            className="type-title text-[1.05rem] tabular-nums"
            initial={false}
            animate={{ opacity: priced ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {scenario.price}
          </motion.span>
        </div>
        <motion.div
          className={`mt-3 flex h-10 items-center justify-center gap-2 rounded-full text-[0.85rem] font-semibold transition-colors duration-300 ${
            done ? "bg-emerald-500 text-white" : "bg-ink text-white"
          }`}
          animate={priced && !done ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.9, repeat: priced && !done ? Infinity : 0 }}
        >
          {done ? (
            <>
              <Check className="h-4 w-4" /> Request sent
            </>
          ) : (
            "Review & send"
          )}
        </motion.div>
        </>
        )}
      </motion.div>
    </div>
  );
}
