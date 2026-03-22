/**
 * SEO Content Block Component
 *
 * Orchestrates all main content sections for the homepage.
 * Structured for optimal search engine indexing.
 */

import { HeroSection } from "./home/HeroSection";
import { TrustedBySection } from "./home/TrustedBySection";
import { HowItWorksSection } from "./home/HowItWorksSection";
import { StatsSection } from "./home/StatsSection";
import { FeaturesSection } from "./home/FeaturesSection";
import { EarnWithUsSection } from "./home/EarnWithUsSection";
import { TestimonialsSection } from "./home/TestimonialsSection";
import { FAQSection } from "./home/FAQSection";
import { CTASection } from "./home/CTASection";
import { type CountryConfig } from "../config/countries";

interface SEOContentBlockProps {
  country: CountryConfig;
}

export function SEOContentBlock({ country }: SEOContentBlockProps) {
  return (
    <>
      {/* Hero */}
      <HeroSection country={country} />

      {/* Features / Why Printdecore */}
      <FeaturesSection country={country} />

      {/* Social proof with inline stats */}
      <TrustedBySection />

      {/* Services showcase - moved to About page */}
      {/* <ServicesSection /> */}

      {/* How it works */}
      <HowItWorksSection country={country} />

      {/* City-specific coverage - Bolt inspired */}
      {/* <CityHighlightSection country={country} /> */}

      {/* Stats */}
      <StatsSection country={country} />

      {/* Multi-audience section - Bolt inspired */}
      <EarnWithUsSection country={country} />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Vendor recruitment */}
      {/* <VendorCTASection country={country} /> */}

      {/* FAQ */}
      <FAQSection />

      {/* Final CTA */}
      <CTASection country={country} />
    </>
  );
}
