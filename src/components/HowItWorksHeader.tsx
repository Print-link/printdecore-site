// import { useState } from 'react'

interface HowItWorksHeaderProps {
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
  setCurrentPage: (page: 'home' | 'vendors' | 'how-it-works') => void
}

export function HowItWorksHeader({
  isMenuOpen,
  setIsMenuOpen,
  setCurrentPage,
}: HowItWorksHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#f5f3f0] dark:border-neutral-800 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-3 text-slate-900 dark:text-white"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-black">
            <span className="material-symbols-outlined text-2xl">print</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight">Printdecore</h2>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
          <nav className="flex items-center gap-8">
            <button
              onClick={() => setCurrentPage('how-it-works')}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              How it Works
            </button>
            <button
              onClick={() => setCurrentPage('vendors')}
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Vendors
            </button>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </a>
          </nav>
          <button className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-slate-900 hover:bg-yellow-400 hover:shadow-glow transition-all">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-slate-600 dark:text-slate-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-[#f5f3f0] dark:border-neutral-800 bg-white dark:bg-background-dark p-4">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => {
                setCurrentPage('how-it-works')
                setIsMenuOpen(false)
              }}
              className="text-sm font-medium hover:text-primary transition-colors text-left"
            >
              How it Works
            </button>
            <button
              onClick={() => {
                setCurrentPage('vendors')
                setIsMenuOpen(false)
              }}
              className="text-sm font-medium hover:text-primary transition-colors text-left"
            >
              Vendors
            </button>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </a>
            <button className="flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-slate-900 hover:bg-yellow-400 transition-all w-fit">
              Get Started
            </button>
          </div>
        </nav>
      )}
    </header>
  )
}

