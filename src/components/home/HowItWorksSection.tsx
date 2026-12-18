/**
 * How it works
 *
 * A real sequence, so it is numbered. On desktop the photo stays pinned
 * while the steps scroll past; the rail on the left fills as you read.
 */

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type CountryConfig } from "../../config/countries";
import customerPhone from "../../assets/optimized/customer-phone.webp";
import printShop from "../../assets/optimized/print-shop.webp";
import courier from "../../assets/optimized/courier.webp";

interface HowItWorksSectionProps {
  country: CountryConfig;
}

const STEPS = [
  {
    title: "Upload your design",
    body: "Send a PDF, PNG, JPG, AI or PSD. Choose the size, paper and quantity, and see prices from shops near you straight away.",
    image: customerPhone,
    alt: "A customer placing a print order on her phone",
  },
  {
    title: "Pick a print shop",
    body: "Compare verified shops by price, distance and reviews, then pay securely through Paystack.",
    image: printShop,
    alt: "A professional print shop with production printers",
  },
  {
    title: "Get it delivered",
    body: "A courier brings your prints to your door, and you can follow the order from the press to your doorstep.",
    image: courier,
    alt: "A courier delivering a parcel",
  },
];

function Step({
  index,
  onActive,
}: {
  index: number;
  onActive: (i: number) => void;
}) {
  const step = STEPS[index];
  const [ref] = useInView({
    rootMargin: "-45% 0px -45% 0px",
    onChange: (inView) => inView && onActive(index),
  });

  return (
    <li ref={ref} className="relative pb-16 pl-14 last:pb-0 lg:min-h-[52vh] lg:pb-0 lg:pl-20">
      <span className="type-title absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-lg text-white lg:h-12 lg:w-12 lg:text-xl">
        {index + 1}
      </span>
      <h3 className="type-title text-[1.9rem] lg:text-[2.5rem]">{step.title}</h3>
      <p className="type-lede mt-4 max-w-md">{step.body}</p>
      <img
        src={step.image}
        alt={step.alt}
        loading="lazy"
        className="mt-8 aspect-[4/3] w-full rounded-[22px] object-cover lg:hidden"
      />
    </li>
  );
}

export function HowItWorksSection({ country }: HowItWorksSectionProps) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 55%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const coverage = country.content.trustIndicators?.coverage;

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-stock py-20 lg:py-28"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)]">
                Upload. Pick a shop. Get it delivered.
              </h2>
              <p className="type-lede mt-6 max-w-lg">
                Print anything from your phone and have it brought to your
                door. No queues, no running from shop to shop.
                {coverage ? ` Now in ${coverage}.` : ""}
              </p>

              <div className="relative mt-12 hidden aspect-[5/4] overflow-hidden rounded-[28px] bg-stock-deep lg:block">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={active}
                    src={STEPS[active].image}
                    alt={STEPS[active].alt}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:pt-[18vh]">
            {/* Progress rail */}
            <div
              aria-hidden
              className="absolute bottom-0 left-5 top-0 w-[2px] bg-stock-deep lg:left-6 lg:top-[18vh]"
            >
              <motion.div
                className="h-full w-full origin-top bg-ink"
                style={{ scaleY: fill }}
              />
            </div>
            <ol ref={listRef} className="relative">
              {STEPS.map((_, i) => (
                <Step key={i} index={i} onActive={setActive} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
