// import { useState } from 'react'
import logoArt from '../assets/LogoArt.png'

interface VendorHeaderProps {
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
}

export function VendorHeader({ isMenuOpen, setIsMenuOpen }: VendorHeaderProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#e6e3db] dark:border-gray-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="px-6 md:px-10 lg:px-40 flex items-center justify-between h-16 relative">
        {/* Logo */}
        <div className="absolute left-6 md:left-10 lg:left-40 top-1/2 -translate-y-1/2 z-10">
          <img 
            src={logoArt} 
            alt="Printdecore Logo" 
            className="h-16 sm:h-20 lg:h-24 w-auto"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center ml-auto">
          <a
            href="/"
            className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
          >
            Marketplace
          </a>
          <a
            href="/vendors"
            className="text-sm font-bold text-primary dark:text-primary"
          >
            Vendors
          </a>
          <a
            href="#login"
            className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
          >
            Log In
          </a>
          <button className="bg-primary hover:bg-primary-dark text-[#181611] text-sm font-bold py-2 px-4 rounded-lg transition-colors">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined cursor-pointer">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[#e6e3db] dark:border-gray-800 bg-white dark:bg-background-dark p-4">
          <div className="flex flex-col gap-4">
            <a
              href="/"
              className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
            >
              Marketplace
            </a>
            <a
              href="/vendors"
              className="text-sm font-bold text-primary dark:text-primary"
            >
              Vendors
            </a>
            <a
              href="#login"
              className="text-sm font-bold text-[#181611] dark:text-gray-200 hover:text-primary transition-colors"
            >
              Log In
            </a>
            <button className="bg-primary hover:bg-primary-dark text-[#181611] text-sm font-bold py-2 px-4 rounded-lg transition-colors w-fit">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

