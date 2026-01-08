/**
 * SEO Content Block Component
 * 
 * This component orchestrates the main SEO-optimized content sections
 * including the hero section, printing services gallery, and features.
 * Structured for optimal search engine indexing.
 */

import { HeroSection } from './home/HeroSection'
import { PrintingServicesGallery } from './home/PrintingServicesGallery'
import { FeaturesSection } from './home/FeaturesSection'

export function SEOContentBlock() {
  return (
    <>
      {/* Hero Section with SEO-optimized content */}
      <HeroSection />

      {/* Printing Services Gallery - SEO Visual Content */}
      <PrintingServicesGallery />

      {/* Why Printdecore Section - SEO Feature Block */}
      <FeaturesSection />
    </>
  )
}
