import { useState } from 'react'
import { Vendors } from './pages/Vendors'
import { HowItWorks } from './pages/HowItWorks'
import { SEOContentBlock } from './components/SEOContentBlock'
import { Header } from './components/Header'
import { HowItWorksSection } from './components/home/HowItWorksSection'
import { CTASection } from './components/home/CTASection'
import { Footer } from './components/Footer'

type Page = 'home' | 'vendors' | 'how-it-works'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Show Vendors page if selected
  if (currentPage === 'vendors') {
    return <Vendors setCurrentPage={setCurrentPage} />
  }

  // Show How It Works page if selected
  if (currentPage === 'how-it-works') {
    return <HowItWorks setCurrentPage={setCurrentPage} />
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-[#181611] dark:text-white overflow-x-hidden">
      {/* Header Navigation */}
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} setCurrentPage={setCurrentPage} />

      {/* Main Content */}
      <main className="relative flex-1">
        {/* SEO Content Block - Hero + Features */}
        <SEOContentBlock />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* CTA Section */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
