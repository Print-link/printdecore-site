import { useState } from 'react'
import { VendorHeader } from '../components/VendorHeader'
import { VendorHero } from '../components/vendor/VendorHero'
import { VendorStats } from '../components/vendor/VendorStats'
import { VendorFeatures } from '../components/vendor/VendorFeatures'
import { VendorTestimonial } from '../components/vendor/VendorTestimonial'
import { VendorCTA } from '../components/vendor/VendorCTA'
import { VendorFooter } from '../components/VendorFooter'

interface VendorsProps {
  setCurrentPage: (page: 'home' | 'vendors' | 'how-it-works') => void
}

export function Vendors({ setCurrentPage }: VendorsProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-[#181611] dark:text-gray-100 font-display transition-colors duration-200 overflow-x-hidden">
      {/* Header Navigation */}
      <VendorHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

      {/* Main Content */}
      <div className="layout-container flex h-full grow flex-col">
        {/* Hero Section */}
        <VendorHero />

        {/* Stats Section */}
        <VendorStats />

        {/* Features Section */}
        <VendorFeatures />

        {/* Testimonial Section */}
        <VendorTestimonial />

        {/* CTA Section */}
        <VendorCTA />
      </div>

      {/* Footer */}
      <VendorFooter />
    </div>
  )
}

