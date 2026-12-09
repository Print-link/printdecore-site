import { type CountryConfig } from "../config/countries";
import { PageHero } from "../components/brand/PageHero";
import { HowItWorksSection } from "../components/home/HowItWorksSection";
import { EscrowSection } from "../components/home/EscrowSection";
import { FAQSection } from "../components/home/FAQSection";
import { CTASection } from "../components/home/CTASection";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface HowItWorksProps {
  setCurrentPage: (page: Page) => void;
  country: CountryConfig;
}

export function HowItWorks({ setCurrentPage: _setCurrentPage, country }: HowItWorksProps) {
  return (
    <>
      <PageHero
        title="How Printdecore works"
        lede="Order from verified local print shops without leaving your desk. Here's what happens from the moment you upload a file to the moment your prints arrive."
      />
      <HowItWorksSection country={country} />
      <EscrowSection />
      <FAQSection />
      <CTASection country={country} />
    </>
  );
}
