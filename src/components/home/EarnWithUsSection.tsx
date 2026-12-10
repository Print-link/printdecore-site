/**
 * Audiences
 *
 * Bolt's Ride / Drive / Business pattern: one large photo tile for the main
 * audience, two smaller ones beside it.
 */

import { Reveal } from "../motion/Reveal";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";
import { WaitlistModal } from "../WaitlistModal";
import customerPay from "../../assets/optimized/customer-pay.webp";
import wideFormatFloor from "../../assets/optimized/wide-format-floor.webp";
import businessOwner from "../../assets/optimized/business-owner.webp";

interface EarnWithUsSectionProps {
  country: CountryConfig;
}

export function EarnWithUsSection({ country }: EarnWithUsSectionProps) {
  const navigate = useNavigate();
  const [showWaitlist, setShowWaitlist] = useState(false);

  const tiles = [
    {
      id: "customers",
      title: "Order prints",
      body: "Upload a file, compare shops and pay only when your prints are right.",
      cta: "Join the waitlist",
      image: customerPay,
      alt: "A customer paying for an order on his tablet",
      onClick: () => setShowWaitlist(true),
      className: "lg:row-span-2 min-h-[30rem] lg:min-h-[44rem]",
      titleSize: "text-[clamp(2.4rem,4.4vw,4rem)]",
    },
    {
      id: "vendors",
      title: "Sell as a print shop",
      body: "Get orders from customers nearby. Free to join, with weekly payouts.",
      cta: "List your shop",
      image: wideFormatFloor,
      alt: "Wide-format printers on a print shop floor",
      onClick: () => navigate(`/${country.locale}/vendors`),
      className: "min-h-[22rem]",
      titleSize: "text-[2rem] lg:text-[2.5rem]",
    },
    {
      id: "business",
      title: "Print for your company",
      body: "Bulk orders, one invoice and an account manager for your team.",
      cta: "Talk to us",
      image: businessOwner,
      alt: "A business owner reviewing work at his desk",
      onClick: () => navigate(`/${country.locale}/contact`),
      className: "min-h-[22rem]",
      titleSize: "text-[2rem] lg:text-[2.5rem]",
    },
  ];

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="shell">
        <Reveal>
          <h2 className="type-headline max-w-3xl text-[clamp(2.25rem,4.6vw,4.25rem)]">
            One marketplace for everyone who prints
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:mt-16 lg:grid-cols-2 lg:grid-rows-2 lg:gap-5">
          {tiles.map((t, i) => (
            <Reveal
              as="article"
              key={t.id}
              delay={i * 0.1}
              className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:p-9 ${t.className}`}
            >
              <img
                src={t.image}
                alt={t.alt}
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent"
              />
              <h3 className={`type-headline ${t.titleSize}`}>{t.title}</h3>
              <p className="mt-3 max-w-sm text-[1.05rem] leading-relaxed text-white/80">
                {t.body}
              </p>
              <div className="mt-6">
                <button onClick={t.onClick} className="btn btn-yellow">
                  {t.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <WaitlistModal
        isOpen={showWaitlist}
        onClose={() => setShowWaitlist(false)}
        country={country.code}
      />
    </section>
  );
}
