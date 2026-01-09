/**
 * SEO Content Block Component
 * 
 * This component orchestrates the main SEO-optimized content sections
 * including the hero section, printing services gallery, and features.
 * Structured for optimal search engine indexing.
 */

import { HeroSection } from "./home/HeroSection";
import { FeaturesSection } from "./home/FeaturesSection";
import { type CountryConfig } from "../config/countries";

interface SEOContentBlockProps {
	country: CountryConfig;
}

export function SEOContentBlock({ country }: SEOContentBlockProps) {
	return (
		<>
			{/* Hero Section with SEO-optimized content */}
			<HeroSection country={country} />

			{/* Why Printdecore Section - SEO Feature Block */}
			<FeaturesSection country={country} />
		</>
	);
}
