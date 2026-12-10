/**
 * Cities
 *
 * Bolt-style city index: every city we open in gets its own page.
 */

import { Reveal } from "../motion/Reveal";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { type CountryConfig } from "../../config/countries";

interface CitiesSectionProps {
  country: CountryConfig;
}

export function CitiesSection({ country }: CitiesSectionProps) {
  if (!country.cities.length) return null;

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="shell">
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <h2 className="type-headline text-[clamp(2.25rem,4.6vw,4.25rem)] lg:col-span-6">
            Printdecore in {country.name}
          </h2>
          <p className="type-lede lg:col-span-5 lg:col-start-8 lg:self-end">
            We're starting with these cities and adding more as print shops
            join. Pick yours to see the areas we cover.
          </p>
        </Reveal>

        <ul className="mt-12 border-b border-stock-deep lg:mt-16">
          {country.cities.map((city, i) => (
            <Reveal as="li" key={city.code} delay={i * 0.08} className="border-t border-stock-deep">
              <Link
                to={`/${country.locale}/cities/${city.code}`}
                className="group -mx-5 flex items-center justify-between gap-6 rounded-[18px] px-5 py-6 transition-colors hover:bg-primary sm:py-8"
              >
                <span className="min-w-0">
                  <span className="type-display block text-[clamp(2.5rem,7vw,5.5rem)]">
                    {city.name}
                  </span>
                  {city.landmarks && city.landmarks.length > 0 && (
                    <span className="mt-3 block truncate text-[0.95rem] text-ink-muted group-hover:text-ink">
                      {city.landmarks.slice(0, 6).join(", ")}
                    </span>
                  )}
                </span>
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-stock transition-colors group-hover:bg-ink group-hover:text-white sm:h-16 sm:w-16">
                  <ArrowRight className="h-6 w-6" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
