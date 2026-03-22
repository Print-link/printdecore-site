import { type CountryConfig } from "../../config/countries";
import smallBusinessOwner from "../../assets/small-business-owner.jpg";
import { ArrowRight } from "lucide-react";

interface VendorHeroProps {
  country?: CountryConfig;
}

export function VendorHero({ country: _country }: VendorHeroProps) {
  return (
    <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden bg-gray-900">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={smallBusinessOwner}
          alt="Printing workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6">
            Grow your printing business with Printdecore
          </h1>

          <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-lg">
            Join the leading marketplace for print vendors in Africa. Receive
            orders, manage your business, and get paid — all from one dashboard.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-10">
            {[
              "Free to join",
              "Secure weekly payouts",
              "Full business dashboard",
              "WhatsApp integration",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-white/80 text-sm"
              >
                <span
                  className="material-symbols-outlined text-primary text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://agents.printdecore.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-[#181611] shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
          >
            Register as a Print Agent
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

          <p className="mt-4 text-sm text-gray-400">
            Already a vendor?{" "}
            <a
              href="https://agents.printdecore.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              Log in to your dashboard
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
