import { HeroSection } from "./home/HeroSection";
import { AIQuoteSection } from "./home/AIQuoteSection";
// import { ResourcesSection } from "./home/ResourcesSection";
import { CTASection } from "./home/CTASection";
import { type CountryConfig } from "../config/countries";
import { HowItWorksSection } from "./home/HowItWorksSection";

interface SEOContentBlockProps {
  country: CountryConfig;
}

export function SEOContentBlock({ country }: SEOContentBlockProps) {
  return (
    <>
      <HeroSection country={country} />
      <HowItWorksSection country={country} />
      <AIQuoteSection />
      {/* <ResourcesSection country={country} /> */}
      <CTASection country={country} />
      {/* <FAQSection /> */}

    </>
  );
}
