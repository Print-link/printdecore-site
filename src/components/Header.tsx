/**
 * Header - Enterprise Redesign
 *
 * Clean, minimal header with sticky behavior and clear CTA.
 */

import { useMemo } from "react";
import logoArt from "../assets/LogoArt.png";
import { CountrySelector } from "./CountrySelector";
import { RegisterDropdown } from "./RegisterDropdown";
import { type CountryConfig } from "../config/countries";
import { useScroll } from "../hooks/useScroll";

type Page = "home" | "vendors" | "how-it-works" | "about";

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  setCurrentPage: (page: Page) => void;
  country?: CountryConfig;
  onCountryChange?: (country: CountryConfig) => void;
}

export function Header({
  isMenuOpen,
  setIsMenuOpen,
  setCurrentPage,
  country,
  onCountryChange,
}: HeaderProps) {
  const { isScrolled, scrollY, scrollDirection } = useScroll(30);

  const isVisible = useMemo(() => {
    return scrollY <= 100 || scrollDirection === "up";
  }, [scrollY, scrollDirection]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ease-in-out ${
        isScrolled
          ? "bg-white/95 dark:bg-[#181611]/95 backdrop-blur-xl shadow-sm border-b border-gray-100 dark:border-gray-800/50"
          : "bg-white/80 dark:bg-[#181611]/80 backdrop-blur-md border-b border-transparent"
      } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => setCurrentPage("home")}
          className="flex-shrink-0 relative z-10"
        >
          <img
            src={logoArt}
            alt="Printdecore Logo"
            className={`w-auto transition-all duration-300 ${
              isScrolled ? "h-14" : "h-16"
            }`}
          />
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          <button
            onClick={() => setCurrentPage("home")}
            className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("resources");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              } else {
                setCurrentPage("home");
                setTimeout(() => {
                  document
                    .getElementById("resources")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }
            }}
            className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white transition-colors"
          >
            Resources
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("how-it-works");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              } else {
                setCurrentPage("how-it-works");
              }
            }}
            className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white transition-colors"
          >
            How It Works
          </button>
          <button
            onClick={() => setCurrentPage("about")}
            className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white transition-colors"
          >
            About
          </button>
          <button
            onClick={() => setCurrentPage("vendors")}
            className="text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white transition-colors"
          >
            For Vendors
          </button>
        </nav>

        {/* Right side - CTA + Country + Auth */}
        <div className="hidden md:flex items-center gap-3">
          {country && onCountryChange && (
            <CountrySelector
              currentCountry={country}
              onCountryChange={onCountryChange}
            />
          )}

          {country && <RegisterDropdown countryLocale={country.locale} />}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-[#181611] dark:text-white">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav
          className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#181611]"
          aria-label="Mobile navigation"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-1">
            {country && onCountryChange && (
              <div className="pb-4 mb-4 border-b border-gray-100 dark:border-gray-800">
                <CountrySelector
                  currentCountry={country}
                  onCountryChange={onCountryChange}
                />
              </div>
            )}

            {[
              { label: "Home", page: "home" as Page },
              { label: "How It Works", page: "how-it-works" as Page },
              { label: "About", page: "about" as Page },
              { label: "For Vendors", page: "vendors" as Page },
            ].map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  setCurrentPage(item.page);
                  setIsMenuOpen(false);
                }}
                className="text-left text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white py-3 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setIsMenuOpen(false);
                const el = document.getElementById("resources");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  setCurrentPage("home");
                  setTimeout(() => {
                    document
                      .getElementById("resources")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }
              }}
              className="text-left text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-[#181611] dark:hover:text-white py-3 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              Resources
            </button>

            {country && (
              <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                <RegisterDropdown countryLocale={country.locale} />
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
