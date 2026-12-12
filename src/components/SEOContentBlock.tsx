/**
 * Homepage
 *
 * Section order follows the visitor's questions: what is it, what can I
 * order, how does it work, is my money safe, who is it for, where is it,
 * and how do I get in.
 */

import { HeroSection } from "./home/HeroSection";
import { ProductTour } from "./home/ProductTour";
import { AIQuoteSection } from "./home/AIQuoteSection";
import { AppScreensSection } from "./home/AppScreensSection";
import { ServicesPicker } from "./home/ServicesPicker";
import { ShopDashboardSection } from "./home/ShopDashboardSection";
import { EarnWithUsSection } from "./home/EarnWithUsSection";
import { ResourcesSection } from "./home/ResourcesSection";
import { CitiesSection } from "./home/CitiesSection";
import { FAQSection } from "./home/FAQSection";
import { CTASection } from "./home/CTASection";
import { type CountryConfig } from "../config/countries";

interface SEOContentBlockProps {
  country: CountryConfig;
}

export function SEOContentBlock({ country }: SEOContentBlockProps) {
  return (
    <>
      <HeroSection country={country} />
      <ProductTour />
      <AppScreensSection />
      <AIQuoteSection />
      <ServicesPicker />
      <EarnWithUsSection country={country} />
      <ShopDashboardSection country={country} />
      <CitiesSection country={country} />
      <ResourcesSection country={country} />
      <FAQSection />
      <CTASection country={country} />
    </>
  );
}
