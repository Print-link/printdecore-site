/**
 * Product tour
 *
 * Four things you do in Printdecore. The list on the left advances on its
 * own with a progress line under the active item; choosing an item stops
 * the auto-advance. On the right, a product panel for that step is drawn
 * on the canvas: a shop's price list, the quote request form, the chat
 * with the shop, and order tracking. Sample shops, names and prices.
 */

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ArrowUp,
  Check,
  Clock,
  FileText,
  MapPin,
  Package,
  Printer,
  Star,
  Truck,
  Upload,
} from "lucide-react";
import { Reveal } from "../motion/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 6500;

const STEPS = [
  {
    title: "Find a shop and see its prices",
    body: "Browse verified print shops near you, compare what they charge and pick the one that suits the job.",
  },
  {
    title: "Not sure what to order? Ask for a quote",
    body: "Describe the job and attach your file. The request goes to shops, and you get a price back.",
  },
  {
    title: "Talk to the shop directly",
    body: "Agree on colours, paper and timing in the chat, before and after you place the order.",
  },
  {
    title: "Follow it to your door",
    body: "See when your job is printed and on its way, or choose to pick it up yourself.",
  },
];

export function ProductTour() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView({ threshold: 0.35 });
  const running = auto && inView && !reduce;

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

        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4" delay={0.05}>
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
                            transition={{ duration: 0.4, ease: EASE }}
                          >
                            <span className="block max-w-md pt-2 leading-relaxed text-ink-muted">{s.body}</span>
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

          <Reveal className="lg:col-span-8" delay={0.12}>
            <div className="relative min-h-[30rem] overflow-hidden rounded-[32px] bg-stock sm:h-[36rem]">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(60% 50% at 65% 40%, rgba(251,189,35,0.14), transparent 70%), radial-gradient(circle, rgba(20,26,38,0.08) 1px, transparent 1.4px)",
                  backgroundSize: "100% 100%, 18px 18px",
                }}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="relative flex min-h-[30rem] items-center justify-center px-4 py-8 sm:absolute sm:inset-0 sm:min-h-0 sm:p-8"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  {active === 0 && <ShopsPanel />}
                  {active === 1 && <QuotePanel />}
                  {active === 2 && <ChatPanel />}
                  {active === 3 && <TrackingPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-3 text-center text-sm text-ink-muted">Sample shops and prices.</p>
          </Reveal>
        </div>
      </div>
      <style>{`@keyframes pd-tour { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  );
}

/* ---------------- Shared pieces ---------------- */

const panel =
  "rounded-[20px] bg-white shadow-[0_40px_80px_-40px_rgba(20,26,38,0.35),0_0_0_1px_rgba(20,26,38,0.06)]";

function Rise({ i = 0, children, className = "" }: { i?: number; children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.09 }}
    >
      {children}
    </motion.div>
  );
}

function Monogram({ text, tone }: { text: string; tone: string }) {
  return (
    <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-sm font-semibold ${tone}`}>
      {text}
    </span>
  );
}

/* ---------------- 1. Shops and prices ---------------- */

const SHOPS = [
  { name: "Osu Print Studio", mono: "OP", tone: "bg-ink text-white", dist: "1.2 km", ready: "Ready today", rating: "4.9" },
  { name: "Labone Copy Centre", mono: "LC", tone: "bg-primary text-ink", dist: "2.6 km", ready: "Ready tomorrow", rating: "4.7" },
  { name: "Ridge Signs & Prints", mono: "RS", tone: "bg-stock text-ink", dist: "3.1 km", ready: "Ready today", rating: "4.8" },
];

const PRICES = [
  ["Business cards, 100", "GH₵ 150"],
  ["A5 flyers, 250", "GH₵ 320"],
  ["Roll-up banner", "GH₵ 480"],
  ["A4 colour print", "GH₵ 2 / page"],
];

function ShopsPanel() {
  return (
    <div className="relative flex w-full max-w-[44rem] flex-col gap-4 sm:flex-row sm:items-start">
      <div className={`${panel} w-full p-4 sm:w-[55%]`}>
        <Rise className="flex items-center justify-between px-1 pb-3">
          <p className="font-semibold text-ink">Print shops near you</p>
          <span className="flex items-center gap-1 text-[0.8rem] text-ink-muted">
            <MapPin className="h-3.5 w-3.5" /> Osu, Accra
          </span>
        </Rise>
        <div className="space-y-1.5">
          {SHOPS.map((s, i) => (
            <Rise key={s.name} i={i + 1}>
              <div className={`flex items-center gap-3 rounded-2xl p-2.5 ${i === 0 ? "bg-stock" : ""}`}>
                <Monogram text={s.mono} tone={s.tone} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.92rem] font-semibold text-ink">{s.name}</p>
                  <p className="text-[0.78rem] text-ink-muted">
                    {s.dist} · {s.ready}
                  </p>
                </div>
                <span className="flex items-center gap-1 text-[0.8rem] font-medium text-ink">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  {s.rating}
                </span>
              </div>
            </Rise>
          ))}
        </div>
      </div>

      <Rise i={2} className={`${panel} w-full p-5 sm:mt-14 sm:w-[45%]`}>
        <div className="flex items-center gap-3">
          <Monogram text="OP" tone="bg-ink text-white" />
          <div>
            <p className="font-semibold leading-tight text-ink">Osu Print Studio</p>
            <p className="flex items-center gap-1 text-[0.78rem] text-ink-muted">
              <Clock className="h-3 w-3" /> Open until 8 pm
            </p>
          </div>
        </div>
        <dl className="mt-4 text-[0.85rem]">
          {PRICES.map(([k, v], i) => (
            <Rise key={k} i={i + 3}>
              <div className="flex justify-between gap-4 border-t border-stock py-2.5">
                <dt className="text-ink-muted">{k}</dt>
                <dd className="font-semibold text-ink">{v}</dd>
              </div>
            </Rise>
          ))}
        </dl>
        <div className="mt-2 flex h-10 items-center justify-center rounded-full bg-ink text-[0.85rem] font-semibold text-white">
          Start an order
        </div>
      </Rise>
    </div>
  );
}

/* ---------------- 2. Quote request ---------------- */

function QuotePanel() {
  return (
    <div className="relative w-full max-w-[34rem]">
      <div className={`${panel} p-6`}>
        <Rise className="flex items-center justify-between">
          <div>
            <p className="text-[0.75rem] font-medium text-ink-muted">Print request</p>
            <p className="text-[1.1rem] font-semibold tracking-tight text-ink">Tell us what you need</p>
          </div>
          <span className="rounded-full bg-stock px-3 py-1 text-[0.75rem] font-medium text-ink-muted">Step 2 of 4</span>
        </Rise>

        <Rise i={1} className="mt-5">
          <p className="mb-1.5 text-[0.8rem] font-medium text-ink">What do you need printed?</p>
          <div className="rounded-xl border border-stock-deep px-3.5 py-3 text-[0.9rem] leading-snug text-ink">
            Programme booklets for a funeral, 200 copies, folded A4, colour cover
          </div>
        </Rise>

        <Rise i={2} className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <p className="mb-1.5 text-[0.8rem] font-medium text-ink">Needed by</p>
            <div className="rounded-xl border border-stock-deep px-3.5 py-2.5 text-[0.9rem] text-ink">Friday</div>
          </div>
          <div>
            <p className="mb-1.5 text-[0.8rem] font-medium text-ink">Delivery or pickup</p>
            <div className="flex rounded-xl bg-stock p-1 text-[0.85rem]">
              <span className="flex-1 rounded-lg bg-white py-1.5 text-center font-semibold text-ink shadow-sm">Delivery</span>
              <span className="flex-1 py-1.5 text-center text-ink-muted">Pickup</span>
            </div>
          </div>
        </Rise>

        <Rise i={3} className="mt-4">
          <p className="mb-1.5 text-[0.8rem] font-medium text-ink">Files</p>
          <div className="flex items-center gap-3 rounded-xl bg-stock px-3.5 py-2.5">
            <FileText className="h-5 w-5 text-ink-soft" />
            <span className="flex-1 text-[0.88rem] text-ink">programme-final.pdf</span>
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: 72 }}
              transition={{ duration: 1.2, delay: 0.7, ease: "easeOut" }}
              className="h-1.5 overflow-hidden rounded-full bg-ink"
            />
            <Check className="h-4 w-4 text-emerald-600" />
          </div>
        </Rise>

        <Rise i={4} className="mt-6 flex h-11 items-center justify-center gap-2 rounded-full bg-ink text-[0.9rem] font-semibold text-white">
          <Upload className="h-4 w-4" /> Ask for a quote
        </Rise>
      </div>

      <motion.div
        className={`${panel} relative mt-3 flex items-center gap-3 p-3.5 pr-5 sm:absolute sm:-bottom-14 sm:-right-10 sm:mt-0`}
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 2.2 }}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-5 w-5" />
        </span>
        <span className="text-[0.85rem] leading-snug">
          <span className="block font-semibold text-ink">Quote received</span>
          <span className="block text-ink-muted">GH₵ 1,150 from Labone Copy Centre</span>
        </span>
      </motion.div>
    </div>
  );
}

/* ---------------- 3. Chat with the shop ---------------- */

function Bubble({ me, i, children }: { me?: boolean; i: number; children: ReactNode }) {
  return (
    <Rise i={i} className={`flex ${me ? "justify-end pl-14" : "pr-14"}`}>
      <span
        className={`rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-snug ${
          me ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-stock text-ink"
        }`}
      >
        {children}
      </span>
    </Rise>
  );
}

function ChatPanel() {
  return (
    <div className={`${panel} flex w-full max-w-[34rem] flex-col overflow-hidden`}>
      <Rise className="flex items-center gap-3 border-b border-stock px-5 py-3.5">
        <Monogram text="RS" tone="bg-stock text-ink" />
        <div className="leading-tight">
          <p className="font-semibold text-ink">Ridge Signs &amp; Prints</p>
          <p className="text-[0.78rem] text-ink-muted">Order #PD-2041 · Flex banner</p>
        </div>
      </Rise>
      <div className="flex flex-col gap-2.5 px-5 py-5">
        <Bubble i={1}>Your banner proof is ready. Can you check the colours?</Bubble>
        <Rise i={2} className="pr-14">
          <div className="overflow-hidden rounded-2xl rounded-bl-md bg-stock p-2">
            <div
              className="flex h-24 items-center justify-center rounded-xl text-[1.1rem] font-semibold tracking-tight text-ink"
              style={{
                background:
                  "linear-gradient(120deg, #FBBD23 0%, #FBBD23 48%, #141A26 48%, #141A26 100%)",
              }}
            >
              <span className="rounded-md bg-white/90 px-2.5 py-1 text-[0.85rem]">Harvest Sunday · 3 × 1 m</span>
            </div>
            <p className="px-1 pt-2 text-[0.78rem] text-ink-muted">banner-proof-v2.png</p>
          </div>
        </Rise>
        <Bubble me i={3}>Looks great. Can the yellow be a little deeper?</Bubble>
        <Bubble i={4}>Done. We'll print it this afternoon and deliver by 5 pm.</Bubble>
      </div>
      <Rise i={5} className="border-t border-stock px-4 py-3">
        <div className="flex items-center gap-2 rounded-full border border-stock-deep py-1.5 pl-4 pr-1.5">
          <span className="flex-1 text-[0.88rem] text-ink-muted">Message Ridge Signs &amp; Prints</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stock text-ink-muted">
            <ArrowUp className="h-4 w-4" />
          </span>
        </div>
      </Rise>
    </div>
  );
}

/* ---------------- 4. Tracking ---------------- */

const TRACK = [
  { label: "Order confirmed", time: "9:12 am", Icon: Check },
  { label: "Printing", time: "10:40 am", Icon: Printer },
  { label: "Out for delivery", time: "1:05 pm", Icon: Truck },
  { label: "Delivered", time: "Arriving by 2:00 pm", Icon: Package },
];

function TrackingPanel() {
  const current = 2;
  return (
    <div className="relative flex w-full max-w-[44rem] flex-col gap-4 sm:flex-row sm:items-center">
      <div className={`${panel} w-full p-6 sm:w-[58%]`}>
        <Rise className="flex items-start justify-between">
          <div>
            <p className="text-[0.75rem] font-medium text-ink-muted">Order #PD-2041</p>
            <p className="text-[1.1rem] font-semibold tracking-tight text-ink">Out for delivery</p>
          </div>
          <span className="rounded-full bg-primary/20 px-3 py-1 text-[0.75rem] font-semibold text-[#8a5a00]">
            On its way
          </span>
        </Rise>
        <ol className="relative mt-5">
          {TRACK.map((t, i) => {
            const doneStep = i < current;
            const now = i === current;
            return (
              <motion.li
                key={t.label}
                className="relative flex gap-3.5 pb-5 last:pb-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.15 + (i + 1) * 0.09 }}
              >
                  {i < TRACK.length - 1 && (
                    <span className="absolute left-[15px] top-8 h-[calc(100%-1.75rem)] w-[2px] bg-stock-deep">
                      {i < current && (
                        <motion.span
                          className="block w-full origin-top bg-ink"
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 + i * 0.35 }}
                          style={{ height: "100%" }}
                        />
                      )}
                    </span>
                  )}
                  <span
                    className={`relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                      doneStep ? "bg-ink text-white" : now ? "bg-primary text-ink" : "bg-stock text-ink-muted"
                    }`}
                  >
                    {now && (
                      <motion.span
                        className="absolute inset-0 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                      />
                    )}
                    <t.Icon className="relative h-4 w-4" />
                  </span>
                  <span className="pt-1">
                    <span className={`block text-[0.92rem] font-semibold ${i > current ? "text-ink-muted" : "text-ink"}`}>
                      {t.label}
                    </span>
                    <span className="block text-[0.78rem] text-ink-muted">{t.time}</span>
                  </span>
              </motion.li>
            );
          })}
        </ol>
      </div>

      <Rise i={3} className={`${panel} w-full p-5 sm:w-[42%]`}>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stock text-sm font-semibold text-ink">KM</span>
          <div className="leading-tight">
            <p className="font-semibold text-ink">Kwesi, your courier</p>
            <p className="text-[0.78rem] text-ink-muted">Motorbike · 12 min away</p>
          </div>
        </div>
        <div className="mt-4 space-y-2 text-[0.85rem]">
          <div className="flex justify-between border-t border-stock pt-2.5">
            <span className="text-ink-muted">Deliver to</span>
            <span className="font-medium text-ink">Spintex Road</span>
          </div>
          <div className="flex justify-between border-t border-stock pt-2.5">
            <span className="text-ink-muted">Items</span>
            <span className="font-medium text-ink">Flex banner, 3 × 1 m</span>
          </div>
        </div>
      </Rise>
    </div>
  );
}
