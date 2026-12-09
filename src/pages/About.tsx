import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { type CountryConfig } from "../config/countries";
import { PageHero, SectionIntro } from "../components/brand/PageHero";
import { CitiesSection } from "../components/home/CitiesSection";
import { CTASection } from "../components/home/CTASection";
import { WaitlistModal } from "../components/WaitlistModal";
import bannerPrinter from "../assets/optimized/banner-printer.webp";
import documentTray from "../assets/optimized/document-tray.webp";
import dashboardScreen from "../assets/optimized/dashboard-screen.webp";
import stickerSheet from "../assets/optimized/sticker-sheet.webp";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface AboutProps {
  setCurrentPage: (page: Page) => void;
  country: CountryConfig;
}

export function About({ setCurrentPage: _setCurrentPage, country }: AboutProps) {
  const navigate = useNavigate();
  const [showWaitlist, setShowWaitlist] = useState(false);

  const products = [
    {
      title: "Print marketplace",
      body: "Browse verified print shops near you, compare prices and reviews, and place your order in one place.",
      cta: "Join the waitlist",
      image: bannerPrinter,
      alt: "A wide-format printer producing a banner",
      onClick: () => setShowWaitlist(true),
    },
    {
      title: "Printdecore for business",
      body: "Bulk orders, the same quality across branches and one dashboard for all your company's printing.",
      cta: "Talk to us",
      image: documentTray,
      alt: "Printed pages in a printer output tray",
      onClick: () => navigate(`/${country.locale}/contact`),
    },
    {
      title: "Sell as a print shop",
      body: "List your services, receive orders from customers in your area and get paid straight to your account.",
      cta: "List your shop",
      image: dashboardScreen,
      alt: "A print shop owner reviewing orders on a large screen",
      onClick: () => navigate(`/${country.locale}/vendors`),
    },
    {
      title: "Order on WhatsApp",
      body: "Send your files to a shop on WhatsApp, get a quote and pay, without downloading an app.",
      cta: "See how it works",
      image: stickerSheet,
      alt: "A sheet of printed round stickers",
      onClick: () => navigate(`/${country.locale}/how-it-works`),
    },
  ];

  return (
    <>
      <PageHero
        title="A marketplace built around local print shops"
        lede="We connect customers with trusted print shops in their area. You find a shop nearby, order online and get professional prints delivered, while the shop gets new customers without extra marketing."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="shell">
          <SectionIntro
            title="One platform for every printing need"
            lede="Ordering prints, running a print shop or managing printing for a company all happen on Printdecore."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-5">
            {products.map((p) => (
              <article
                key={p.title}
                className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[28px] bg-ink p-7 text-white sm:p-9"
              >
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"
                />
                <h3 className="type-headline text-[2rem] lg:text-[2.5rem]">{p.title}</h3>
                <p className="mt-3 max-w-md text-[1.05rem] leading-relaxed text-white/80">
                  {p.body}
                </p>
                <div className="mt-6">
                  <button onClick={p.onClick} className="btn btn-yellow">
                    {p.cta}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-stock-deep">
        <CitiesSection country={country} />
      </div>
      <CTASection country={country} />

      <WaitlistModal
        isOpen={showWaitlist}
        onClose={() => setShowWaitlist(false)}
        country={country.code}
      />
    </>
  );
}
