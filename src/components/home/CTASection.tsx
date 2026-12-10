/**
 * Closing call to action: a process-yellow sheet with crop marks.
 */

import { type CountryConfig } from "../../config/countries";
import { WaitlistForm } from "./WaitlistForm";
import { Reveal } from "../motion/Reveal";

interface CTASectionProps {
  country: CountryConfig;
}

export function CTASection({ country }: CTASectionProps) {
  const firstCity = country.cities[0]?.name ?? country.name;

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="shell">
        <Reveal y={40}>
          <div className="grid grid-cols-1 gap-10 rounded-[32px] bg-primary px-6 py-14 sm:px-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-24">
            <h2 className="type-display text-[clamp(2.5rem,5vw,4.75rem)] lg:col-span-7">
              Be first in line when we open in {firstCity}
            </h2>
            <div className="lg:col-span-5 lg:self-end">
              <p className="mb-6 text-lg leading-relaxed text-ink/80">
                Leave your email and we'll tell you the day you can place
                your first order.
              </p>
              <WaitlistForm
                userType="customer"
                country={country.code}
                variant="cta"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
