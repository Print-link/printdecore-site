/**
 * Our services
 *
 * Bolt-style service carousel. Each card is a feature that exists in the
 * Printdecore app today (or is marked as coming soon).
 */

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { WaitlistModal } from "../WaitlistModal";
import customerPhone from "../../assets/optimized/customer-phone.webp";
import officePrint from "../../assets/optimized/office-print.webp";
import businessOwner from "../../assets/optimized/business-owner.webp";
import courier from "../../assets/optimized/courier.webp";
import printShop from "../../assets/optimized/print-shop.webp";
import wideFormatFloor from "../../assets/optimized/wide-format-floor.webp";

interface AppServicesSectionProps {
  country: CountryConfig;
}

type Action = "waitlist" | "vendors" | "how" | "contact" | null;

const SERVICES: {
  title: string;
  body: string;
  cta?: string;
  action: Action;
  image: string;
  alt: string;
  soon?: boolean;
}[] = [
  {
    title: "Order prints",
    body: "Pick a shop near you, choose your specs and send your file in a few taps.",
    cta: "Join the waitlist",
    action: "waitlist",
    image: customerPhone,
    alt: "A customer placing an order on her phone",
  },
  {
    title: "Print Assistant",
    body: "Not sure what to ask for? Describe the job and get a quote back.",
    cta: "See how it works",
    action: "how",
    image: officePrint,
    alt: "A man collecting printed pages from an office printer",
  },
  {
    title: "Chat with the shop",
    body: "Message the print shop about your job before and after you order.",
    cta: "Join the waitlist",
    action: "waitlist",
    image: businessOwner,
    alt: "A business owner reading messages at his desk",
  },
  {
    title: "Delivery and tracking",
    body: "Follow your order from the press to your door, or pick it up yourself.",
    cta: "See how it works",
    action: "how",
    image: courier,
    alt: "A courier handing over a parcel",
  },
  {
    title: "Buy a printer",
    body: "Browse printers for sale in the app and order one for your home, office or shop.",
    cta: "Join the waitlist",
    action: "waitlist",
    image: printShop,
    alt: "Production printers in a print shop",
  },
  {
    title: "Printer repairs",
    body: "Book a technician for your printers and finishing equipment.",
    action: null,
    image: wideFormatFloor,
    alt: "Wide-format printers on a shop floor",
    soon: true,
  },
];

export function AppServicesSection({ country }: AppServicesSectionProps) {
  const navigate = useNavigate();
  const [showWaitlist, setShowWaitlist] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  const run = (action: Action) => {
    if (action === "waitlist") setShowWaitlist(true);
    if (action === "vendors") navigate(`/${country.locale}/vendors`);
    if (action === "how") navigate(`/${country.locale}/how-it-works`);
    if (action === "contact") navigate(`/${country.locale}/contact`);
  };

  const scroll = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: "smooth" });
  };

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="shell text-center">
        <h2 className="type-headline text-[clamp(2.25rem,4.2vw,3.75rem)]">
          Our services
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[1.1rem] leading-relaxed text-ink-muted">
          Everything you need to get a print job done, in one app. Some
          services start in selected cities first.
        </p>
      </div>

      <div
        ref={scroller}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scrollbar-none [scroll-padding-inline:1.25rem] sm:[scroll-padding-inline:2rem] lg:mt-16 lg:[scroll-padding-inline:max(3rem,calc((100vw-88rem)/2+3rem))]"
      >
        <span aria-hidden className="w-1 flex-shrink-0 sm:w-4 lg:w-[max(2rem,calc((100vw-88rem)/2+2rem))]" />
        {SERVICES.map((s) => (
          <article
            key={s.title}
            data-card
            className="relative isolate flex h-[30rem] w-[80vw] flex-shrink-0 snap-start flex-col overflow-hidden rounded-[24px] bg-ink p-7 text-white sm:w-[22rem] lg:h-[32rem]"
          >
            <img
              src={s.image}
              alt={s.alt}
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/30 to-transparent"
            />
            <h3 className="type-title text-[1.6rem]">{s.title}</h3>
            <p className="mt-2 max-w-[17rem] leading-relaxed text-white/80">{s.body}</p>
            <div className="mt-6">
              {s.soon ? (
                <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                  Coming soon
                </span>
              ) : (
                <button onClick={() => run(s.action)} className="btn btn-yellow !px-5 !py-3 text-[0.95rem]">
                  {s.cta}
                </button>
              )}
            </div>
          </article>
        ))}
        <span aria-hidden className="w-1 flex-shrink-0 sm:w-4 lg:w-8" />
      </div>

      <div className="shell mt-6 flex justify-end gap-2">
        <button
          onClick={() => scroll(-1)}
          aria-label="Previous services"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-stock transition-colors hover:bg-ink hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Next services"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-stock transition-colors hover:bg-ink hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <WaitlistModal
        isOpen={showWaitlist}
        onClose={() => setShowWaitlist(false)}
        country={country.code}
      />
    </section>
  );
}
